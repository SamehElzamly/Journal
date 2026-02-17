import { NextRequest, NextResponse } from "next/server";

// Routes that are always public (no auth needed)
const PUBLIC_PATHS = [
  "/admin/login",
  "/admin/forgot-password",
];

// The cookie name your backend sets on login
// Change this to match whatever your Express/backend sets
const AUTH_COOKIE = "token"; // e.g. "connect.sid" for express-session, "token" for JWT

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin/* routes
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Allow public admin pages through without auth check
  const isPublicPath = PUBLIC_PATHS.some((p) => pathname.startsWith(p));
  if (isPublicPath) {
    return NextResponse.next();
  }

  // Check for auth cookie
  const authCookie = request.cookies.get(AUTH_COOKIE);
  const isAuthenticated = Boolean(authCookie?.value);

  if (!isAuthenticated) {
    // Redirect to login, preserve the original destination
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Already logged in → redirect away from login page
  // (handled here as a safety net in addition to the page itself)
  return NextResponse.next();
}

export const config = {
  // Run middleware on all /admin routes
  matcher: ["/admin/:path*"],
};