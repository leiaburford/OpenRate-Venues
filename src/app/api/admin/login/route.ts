import {
  adminCookieOptions,
  createAdminSession,
  expectedAdminToken,
  tokensMatch,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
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
