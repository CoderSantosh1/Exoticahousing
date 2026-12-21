import { NextResponse, type NextRequest } from "next/server";
import { seoSlugs } from "@/lib/data/seo-slugs";

/**
 * Trailing-slash rules (same as the live site):
 *  - /exotica-one32  -> 301 -> /exotica-one32/
 *  - /exotica-one32-noida (ad landing page) and the keyword landing pages keep their slash too
 *  - any other /path/ -> 301 -> /path
 */
const JOBS = ["planning-manager", "senior-architect", "guest-relation-executive"];
const EVENTS = ["1", "2"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/exotica-one32") {
    return NextResponse.redirect(new URL(`/exotica-one32/${search}`, request.url), 301);
  }
  // keyword landing pages keep their trailing slash (the live site sends /slug -> /slug/)
  if (seoSlugs.includes(pathname.slice(1))) {
    return NextResponse.redirect(new URL(`${pathname}/${search}`, request.url), 301);
  }
  if (seoSlugs.includes(pathname.slice(1, -1)) && pathname.endsWith("/")) return NextResponse.next();
  if (pathname === "/exotica-one32-noida") {
    return NextResponse.redirect(new URL(`/exotica-one32-noida/${search}`, request.url), 301);
  }
  if (pathname.length > 1 && pathname.endsWith("/") && pathname !== "/exotica-one32/" && pathname !== "/exotica-one32-noida/") {
    return NextResponse.redirect(new URL(pathname.replace(/\/+$/, "") + search, request.url), 301);
  }
  // unknown query values on the query-string pages -> real 404
  const q = request.nextUrl.searchParams;
  if (pathname === "/job-detail" && !JOBS.includes(q.get("job") ?? "")) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url));
  }
  if (pathname === "/events-gallery" && !EVENTS.includes(q.get("event_category_id") ?? "")) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|uploads|video|pdf|comingsoon|css|js|fonts|favicon.ico).*)"],
};
