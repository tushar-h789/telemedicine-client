import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {

  const path = request.nextUrl.pathname;
  // Get token, tokenType, and userType from cookies
  const token = request.cookies.get("token") || "";
//   const tokenType = request.cookies.get("tokenType")?.value || "";
  const userType = request.cookies.get("userType")?.value || "";

  // Log the token, userType for debugging


  // Define public paths where authentication is not required
  const publicPaths = ["/login", "/sign-up", "/forgot-password",];
  const isPublicPath = publicPaths.includes(path);

  
    if (!token && path === "/") {
    return NextResponse.next(); // Allow access to landing page for non-logged-in users
  }
  // If not logged in and trying to access protected route, redirect to /login
  if (!token && !isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If logged in and trying to access public route, redirect to /dashboard
  if (token && isPublicPath) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (token && path === "/" && userType === "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url)); // Admin should not access landing page
  }

  return NextResponse.next(); // Continue request for non-redirect routes
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/login", "/sign-up", "/forgot-password", "/dashboard/:path*","/"],
};
