import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";

export const visitorCookie = "__Host-nar_visitor";
export const ttl = 1800;
export const action = "teacher_plaza";
export const hosts = ["www.narrativeos.cn", "narrativeos.cn"];
type Config = { mode: "observe" | "enforce"; siteKey: string; secretKey: string; signingSecret: string };

let previous: Config | undefined;
export async function readGuard() {
  try {
    const c = JSON.parse(await readFile("/run/nar-security/security.json", "utf8"));
    if (c.mode === "off") return previous = undefined;
    if (!["observe", "enforce"].includes(c.mode) || ![c.siteKey,c.secretKey,c.signingSecret].every(
      key => typeof key === "string" && /^[a-zA-Z0-9_-]{16,256}$/.test(key)
    ) || c.signingSecret.length < 32) throw new Error("configuration");
    previous = c;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT" || previous)
      console.error("plaza guard configuration unavailable");
  }
  return previous;
}

export function complex(values: Record<string, string | string[] | undefined>) {
  const count = ["stage","subject","grade","curriculum","tag","resource","featuredOnly","author","after","before"]
    .reduce((sum,key) => sum + [values[key]].flat().filter(Boolean).length, 0);
  return count >= 3 || Number.parseInt(String(values.page), 10) > 5;
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(action + ":" + payload).digest("base64url");
}

export function issue(secret: string, now = Date.now()) {
  const payload = randomUUID() + "." + (now + ttl * 1000);
  return payload + "." + sign(payload, secret);
}

export function visitor(value: string | undefined, secret: string, now = Date.now()) {
  if (!value || !/^[a-f0-9-]{36}\.\d{13}\.[\w-]{43}$/.test(value)) return;
  const [id, expires, mac] = value.split(".");
  if (Number(expires) <= now) return;
  if (timingSafeEqual(Buffer.from(mac), Buffer.from(sign(id + "." + expires, secret)))) return id;
}

// Bounded, single-process rolling minute for visitors, verification IPs and fixed keys.
const windows = new Map<string, number[]>();
export function allow(key: string, limit: number, now = Date.now()) {
  const times = (windows.get(key) ?? []).filter(t => t > now - 60000);
  if (times.length >= limit) return false;
  if (windows.size >= 10000 && !windows.has(key)) {
    for (const [k,v] of windows) if (v[v.length - 1] <= now - 60000) windows.delete(k);
    if (windows.size >= 10000) return false;
  }
  windows.set(key, [...times, now]);
  return true;
}

export async function guard(token: string | undefined) {
  const c = await readGuard();
  if (!c) return;
  if (c.mode === "observe") {
    if (allow("observe", 1)) console.info("plaza guard: complex anonymous request");
    return;
  }
  const id = visitor(token, c.signingSecret);
  if (!id) return { status: 403, siteKey: c.siteKey };
  if (!allow("visitor:" + id, 30)) return { status: 429 };
}

export async function validate(secret: string, token: string, host: string) {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({secret, response: token}),
    signal: AbortSignal.timeout(5000), cache: "no-store", redirect: "error",
  });
  if (!res.ok) throw new Error("Siteverify unavailable");
  const data = await res.json();
  return data.success === true && data.hostname === host && hosts.includes(host) && data.action === action;
}
