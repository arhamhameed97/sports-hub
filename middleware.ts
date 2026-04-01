import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE = "admin_session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    const token = request.cookies.get(COOKIE)?.value;
    if (token && secret && secret.length >= 16) {
      try {
        await jwtVerify(token, new TextEncoder().encode(secret));
        return NextResponse.redirect(new URL("/admin/products", request.url));
      } catch {
        /* fall through to login page */
      }
    }
    return NextResponse.next();
  }

  if (!secret || secret.length < 16) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const token = request.cookies.get(COOKIE)?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
