import { clearAdminCookieOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const cookie = clearAdminCookieOptions(request);
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `${cookie.name}=; Path=${cookie.path}; Max-Age=0; HttpOnly; SameSite=Lax${cookie.secure ? "; Secure" : ""}`,
  );
  return response;
}
