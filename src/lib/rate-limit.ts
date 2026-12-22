import { sql } from "./db";
import { ensureReady } from "./ensure";

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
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
