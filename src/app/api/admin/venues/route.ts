import { assertSameOriginMutation, isAdminRequest } from "@/lib/auth";
import { updateVenueFlags } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  const body = (await request.json()) as { slug?: string; featured?: boolean; exclusiveCitySponsor?: boolean };
  if (!body.slug) return Response.json({ error: "Missing venue." }, { status: 400 });
  await updateVenueFlags(body.slug, {
    featured: Boolean(body.featured),
    exclusiveCitySponsor: Boolean(body.exclusiveCitySponsor),
  });
  return Response.json({ ok: true });
}
