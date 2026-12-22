import { assertSameOriginMutation, isAdminRequest } from "@/lib/auth";
import { importVenuesCsv } from "@/lib/csv";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "CSV file required." }, { status: 400 });
  if (file.size > 1_000_000) return Response.json({ error: "CSV is too large." }, { status: 400 });
  const text = await file.text();
  const result = await importVenuesCsv(text);
  return Response.json(result);
}
