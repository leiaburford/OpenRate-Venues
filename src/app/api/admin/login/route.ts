import {
  adminCookieOptions,
  assertSameOriginMutation,
  createAdminSession,
  expectedAdminToken,
  tokensMatch,
} from "@/lib/auth";
import { clientKey, tooManyRequests } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  if (await tooManyRequests(`admin-login:${clientKey(request)}`, 5, 15 * 60)) {
    return Response.json({ error: "Too many sign-in attempts. Try again later." }, { status: 429 });
  }
  const body = (await request.json()) as { token?: string };
  const expected = expectedAdminToken();
  if (!expected || !tokensMatch(String(body.token ?? ""), expected)) {
    return Response.json({ error: "Invalid admin token." }, { status: 401 });
  }
  const cookie = adminCookieOptions(request);
  const value = await createAdminSession();
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `${cookie.name}=${value}; Path=${cookie.path}; Max-Age=${cookie.maxAge}; HttpOnly; SameSite=Lax${cookie.secure ? "; Secure" : ""}`,
  );
  return response;
}
