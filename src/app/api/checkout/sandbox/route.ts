import { completeCheckout, getCheckoutSession } from "@/lib/checkout";
import { assertSameOriginMutation } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  const form = await request.formData();
  const sessionId = String(form.get("session") ?? "");
  const session = await getCheckoutSession(sessionId);
  if (!session || session.mode !== "sandbox") {
    return Response.json({ error: "Sandbox session not found." }, { status: 404 });
  }
  await completeCheckout(session.id);
  return new Response(null, {
    status: 303,
    headers: { Location: `/for-venues/success?session=${session.id}` },
  });
}
