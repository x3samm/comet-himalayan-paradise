import { isLiveSite } from "@/lib/liveSite";
import { guestFeedback } from "@/lib/guestFeedback";
import { readLimitedBody } from "@/lib/readLimitedBody";

export async function POST(request: Request) {
  if (!(await isLiveSite())) return new Response(null, { status: 404 });
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Use the feedback form on this page." }, { status: 400 });
  }
  try {
    const body = await readLimitedBody(request, 14000);
    if (body === null) return Response.json({ error: "Your message is too long." }, { status: 413 });
    const response = await guestFeedback("submit", body);
    const result = await response.json();
    if (response.ok && typeof result.reference === "string" && result.reference) {
      return Response.json({ reference: result.reference }, { status: 201 });
    }
    if ([400, 409, 413, 429].includes(response.status) && typeof result.error === "string") {
      return Response.json({ error: result.error }, { status: response.status });
    }
  } catch {
    // A retry uses the same request ID when the save could not be confirmed.
  }
  return Response.json({ error: "We couldn’t confirm your feedback. Please try again." }, { status: 503 });
}

export async function GET(request: Request) {
  if (!(await isLiveSite())) return new Response(null, { status: 404 });
  const page = Number(new URL(request.url).searchParams.get("page") || "1");
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000) return Response.json({ error: "Invalid page." }, { status: 400 });
  try {
    const response = await guestFeedback("published", JSON.stringify({ page }));
    if (response.ok) {
      const result = await response.json();
      if (Array.isArray(result.items)) return Response.json({ items: result.items, hasNext: result.hasNext === true }, { headers: { "Cache-Control": "no-store" } });
    }
  } catch { /* Existing testimonials remain available. */ }
  return Response.json({ error: "Reviews are temporarily unavailable." }, { status: 503, headers: { "Cache-Control": "no-store" } });
}
