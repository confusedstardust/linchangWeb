import { NextResponse } from "next/server";
import { isIP } from "node:net";
import { allow, hosts, issue, readGuard, ttl, validate, visitorCookie } from "@/lib/plaza-guard";

export async function POST(req: Request) {
  const host = req.headers.get("host")?.toLowerCase() ?? "";
  const reject = (status: number) => new NextResponse(null, { status, headers: {"Cache-Control":"no-store"} });
  if (!hosts.includes(host) || req.headers.get("origin") !== "https://" + host) return reject(403);
  const size = Number(req.headers.get("content-length"));
  if (!size || size > 4096 || req.headers.get("content-type") !== "application/json") return reject(400);
  const token = (await req.json().catch(() => null))?.token;
  if (typeof token !== "string" || !token || token.length > 2048) return reject(400);
  // Production Nginx overwrites X-Real-IP, and Docker only publishes on loopback.
  const ip = req.headers.get("x-real-ip") ?? "";
  if (isIP(ip) && !allow("verify:" + ip, 20)) return reject(429);
  if (!allow("verify", 180)) return reject(429);
  const c = await readGuard();
  if (!c) return reject(503);
  try {
    if (!(await validate(c.secretKey, token, host))) return reject(403);
  } catch {
    return reject(503);
  }
  const response = new NextResponse(null, { status: 204, headers: {"Cache-Control":"no-store"} });
  response.cookies.set(visitorCookie, issue(c.signingSecret), {
    httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: ttl,
  });
  return response;
}
