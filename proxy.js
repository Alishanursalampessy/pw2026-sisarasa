import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Redirect awal saja; cek role tetap dilakukan di server.
export function proxy(request) {
  if (!getSessionCookie(request)) return NextResponse.redirect(new URL("/login", request.url));
}

export const config = { matcher: ["/profil/:path*", "/keranjang", "/checkout", "/pesanan/:path*", "/dashboard/:path*"] };
