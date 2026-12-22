import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";
import { ensureReady } from "./ensure";

const COOKIE = "orv_admin";
const MAX_AGE_SEC = 60 * 60 * 12;

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function adminTokenConfigured(): boolean {
  return (process.env.OPENRATE_ADMIN_TOKEN?.trim() ?? "") !== "" || !published();
}

export function expectedAdminToken(): string {
  const fromEnv = process.env.OPENRATE_ADMIN_TOKEN?.trim() ?? "";
  if (fromEnv !== "") return fromEnv;
  if (!published()) return "openrate-local-admin";
  return "";
}

export function tokensMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

async function sessionSecret(): Promise<string> {
  await ensureReady();
  const rows = await sql<{ value: string }>("select value from app_kv where key = $1", ["session_secret"]);
  if (rows[0]?.value) return rows[0].value;
  const secret = randomBytes(32).toString("hex");
  await sql("insert into app_kv (key, value) values ($1, $2) on conflict (key) do nothing", [
    "session_secret",
    secret,
  ]);
  const again = await sql<{ value: string }>("select value from app_kv where key = $1", ["session_secret"]);
  return again[0]?.value ?? secret;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export async function createAdminSession(): Promise<string> {
  const secret = await sessionSecret();
  const exp = Date.now() + MAX_AGE_SEC * 1000;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(payload, secret)}`;
}

export async function verifyAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expRaw, mac] = parts;
  if (role !== "admin") return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const secret = await sessionSecret();
  const expected = sign(`${role}.${expRaw}`, secret);
  return tokensMatch(mac, expected);
}

export async function isAdminRequest(): Promise<boolean> {
  const jar = await cookies();
  return verifyAdminSession(jar.get(COOKIE)?.value);
}

export function adminCookieOptions(request?: Request) {
  const forwarded = request?.headers.get("x-forwarded-proto");
  const https = forwarded === "https" || (request ? new URL(request.url).protocol === "https:" : false);
  return {
    name: COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: https,
    path: "/",
    maxAge: MAX_AGE_SEC,
  };
}

export function clearAdminCookieOptions(request?: Request) {
  return { ...adminCookieOptions(request), maxAge: 0 };
}

export function assertSameOriginMutation(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return null;
  if (site) return Response.json({ error: "Forbidden" }, { status: 403 });
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}
