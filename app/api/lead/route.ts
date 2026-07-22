import { NextResponse } from "next/server";

// Pranon lead-et nga QuoteForm dhe ia përcjell GoHighLevel-it përmes
// inbound webhook-ut (krijohet në GHL: Automation → Workflow → Inbound Webhook).
// Vendos URL-në te env: GHL_LEAD_WEBHOOK_URL
export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  // honeypot: bot-et e mbushin fushën e fshehur "company"
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const required = ["full_name", "email", "phone"] as const;
  for (const f of required) {
    if (typeof data[f] !== "string" || !(data[f] as string).trim()) {
      return NextResponse.json({ ok: false, error: `missing-${f}` }, { status: 400 });
    }
  }

  const webhook = process.env.GHL_LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.error("[lead] GHL_LEAD_WEBHOOK_URL mungon — lead i papërcjellë:", JSON.stringify(data));
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        property_type: data.property_type || "",
        service: data.service || "",
        service_date: data.service_date || "",
        message: data.message || "",
        source: data.source || "roofonnyc.com",
        submitted_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      console.error("[lead] GHL webhook ktheu", res.status);
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead] dështoi përcjellja te GHL:", e);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
