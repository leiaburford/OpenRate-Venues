import { assertSameOriginMutation, isAdminRequest } from "@/lib/auth";
import { applyUpgradeRequest } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  const body = (await request.json()) as { sessionId?: string };
  if (!body.sessionId) return Response.json({ error: "Missing upgrade request." }, { status: 400 });
  try {
    await applyUpgradeRequest(body.sessionId);
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Could not apply upgrade." }, { status: 400 });
  }
}
