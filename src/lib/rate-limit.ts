import { sql } from "./db";
import { ensureReady } from "./ensure";

const IP_PATTERN = /^(?:\d{1,3}\.){3}\d{1,3}$|^[0-9a-f:]+$/i;

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

function validIp(value: string | undefined): string | null {
  const ip = value?.trim() ?? "";
  if (!ip || ip.length > 64 || !IP_PATTERN.test(ip)) return null;
  return ip;
}

export function clientKey(request: Request): string {
  // Only the published host sits behind a proxy that appends the real client address.
  // The left-most X-Forwarded-For value and X-Real-IP can be set by the visitor, so ignore them.
  if (!published()) return "local";
  const hops = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((part) => validIp(part))
    .filter((part): part is string => Boolean(part));
  return hops.at(-1) ?? "unknown";
}

export async function tooManyRequests(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  await ensureReady();
  const rows = await sql<{ count: number; window_start: string | Date }>(
    "select count, window_start from rate_limits where key = $1",
    [key],
  );
  const now = Date.now();
  const current = rows[0];
  if (!current) {
    await sql("insert into rate_limits (key, count, window_start) values ($1, 1, now())", [key]);
    return false;
  }
  const started = new Date(current.window_start).getTime();
  if (!Number.isFinite(started) || now - started > windowSeconds * 1000) {
    await sql("update rate_limits set count = 1, window_start = now() where key = $1", [key]);
    return false;
  }
  if (Number(current.count) >= limit) return true;
  await sql("update rate_limits set count = count + 1 where key = $1", [key]);
  return false;
}
