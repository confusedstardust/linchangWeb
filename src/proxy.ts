import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// A separate deployment can point its subdomain at this app without changing
// the existing NarrativeOS homepage. Leave LITTLE_LION_HOST unset locally.
export function proxy(request: NextRequest) {
  const host = process.env.LITTLE_LION_HOST?.trim().toLowerCase();
  if (!host) return NextResponse.next();

  const requestHost = request.headers.get("host")?.split(":")[0].toLowerCase();
  if (requestHost !== host || request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  const target = request.nextUrl.clone();
  target.pathname = "/little-lion";
  return NextResponse.rewrite(target);
}

export const config = { matcher: "/" };
