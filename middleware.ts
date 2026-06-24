import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { updateSession } from "@/lib/supabase/middleware";
import { env } from "@/lib/env";

/**
 * Matches everything except Next internals and static assets.
 * Keeping the matcher explicit avoids running middleware on /_next/* and
 * favicon hits (which would otherwise run on every asset request).
 */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Always refresh the Supabase session cookie (no-op if unconfigured).
  await updateSession(request);

  // During local setup (no env) we let everything through so the UI is
  // still explorable without a backend.
  if (!env.isSupabaseConfigured) return NextResponse.next();

  // 2. Route guarding. Re-create a client to read the (now-refreshed) session.
  const supabase = createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll() {
        /* session cookie already refreshed in updateSession */
      },
    },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthPage =
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/forgot-password");

  const isCallback = pathname.startsWith("/auth/callback");
  const isPublic = pathname === "/" || isAuthPage || isCallback;

  // Authenticated user hitting /login etc. → send to the app.
  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/home";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Anonymous user hitting a protected route → send to login with a redirect hint.
  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
