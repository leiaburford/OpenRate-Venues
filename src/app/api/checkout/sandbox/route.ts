import { getCheckoutSession, recordSandboxRequest } from "@/lib/checkout";
import { assertSameOriginMutation } from "@/lib/auth";
import { clientKey, tooManyRequests } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  if (await tooManyRequests(`sandbox:${clientKey(request)}`, 8, 60 * 60)) {
    return Response.json({ error: "Too many checkout attempts. Please try again later." }, { status: 429 });
  }
  const form = await request.formData();
  const sessionId = String(form.get("session") ?? "");
  const session = await getCheckoutSession(sessionId);
  if (!session || session.mode !== "sandbox") {
    return Response.json({ error: "Sandbox session not found." }, { status: 404 });
  }
  await recordSandboxRequest(session.id);
  return new Response(null, {
    status: 303,
    headers: { Location: `/for-venues/success?session=${session.id}` },
  });
}
