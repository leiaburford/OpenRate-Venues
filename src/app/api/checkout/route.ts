import { assertSameOriginMutation } from "@/lib/auth";
import { startCheckout, type TierId } from "@/lib/checkout";
import { clientKey, tooManyRequests } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

function publicOrigin(request: Request): string {
  const origin = request.headers.get("origin");
  if (origin && origin !== "null") return origin;
  return new URL(request.url).origin;
}

export async function POST(request: Request) {
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  if (await tooManyRequests(`checkout:${clientKey(request)}`, 8, 60 * 60)) {
    return Response.json({ error: "Too many checkout attempts. Please try again later." }, { status: 429 });
  }
  try {
    const body = (await request.json()) as { venueSlug?: string; email?: string; tier?: string };
    const venueSlug = String(body.venueSlug ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const tier = body.tier === "sponsor" ? "sponsor" : body.tier === "featured" ? "featured" : null;
    if (!venueSlug || !email.includes("@") || !tier) {
      return Response.json({ error: "Venue, email, and tier are required." }, { status: 400 });
    }
    const result = await startCheckout({
      venueSlug,
      email,
      tier: tier as TierId,
      origin: publicOrigin(request),
    });
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Checkout failed." }, { status: 400 });
  }
}
