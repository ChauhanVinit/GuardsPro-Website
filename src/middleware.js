import { NextResponse } from "next/server";
import solutionSlugs from "./app/solutions/data/slugs";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname.startsWith("/solutions/") ||
    pathname.startsWith("/web-portal/") ||
    pathname.startsWith("/mobile-apps/") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    pathname.startsWith("/assets") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const cleaned =
    pathname.endsWith("/") && pathname !== "/"
      ? pathname.slice(0, -1)
      : pathname;
  const slug = cleaned.startsWith("/") ? cleaned.slice(1) : cleaned;

  // Clean URLs for policies → rewrite to /policies/[slug]
  const policyRewriteMap = {
    terms: "/policies/terms-and-conditions",
    "privacy-policy": "/policies/privacy-policy",
    "gdpr-ready": "/policies/gdpr-ready",
    dpa: "/policies/dpa",
    "refund-policy": "/policies/refund-policy",
    subprocessor: "/policies/subprocessor",
    cookies: "/policies/cookies",
  };
  if (policyRewriteMap[slug]) {
    const url = request.nextUrl.clone();
    url.pathname = policyRewriteMap[slug];
    return NextResponse.rewrite(url);
  }

  if (solutionSlugs.includes(slug)) {
    const url = request.nextUrl.clone();
    url.pathname = `/solutions/${slug}`;
    return NextResponse.rewrite(url);
  }

  // Legacy rewrites for portals → new consolidated structure
  if (slug === "guard-web-portal" || slug === "client-web-portal") {
    const url = request.nextUrl.clone();
    url.pathname = `/web-portal/${slug}`;
    return NextResponse.rewrite(url);
  }

  // Clean URLs for mobile apps → consolidated dynamic route
  if (slug === "guard-mobile-app" || slug === "client-mobile-app") {
    const url = request.nextUrl.clone();
    url.pathname = `/mobile-apps/${slug}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}
