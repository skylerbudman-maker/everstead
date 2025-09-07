import { db } from "../../../lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const count = await db.organization.count();
    return new Response(JSON.stringify({ ok: true, organizations: count }), {
      headers: { "content-type": "application/json" },
      status: 200,
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      headers: { "content-type": "application/json" },
      status: 200,
    });
  }
}
