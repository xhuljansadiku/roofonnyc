import { NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL } from "@/lib/site";

// Pranon lead-et nga QuoteForm dhe i dërgon paralelisht në dy kanale
// të pavarura, njëri s'e bllokon tjetrin:
//  1) GoHighLevel, përmes inbound webhook-ut (krijohet në GHL: Automation →
//     Workflow → Inbound Webhook). Vendos URL-në te env: GHL_LEAD_WEBHOOK_URL
//  2) Email njoftimi, përmes Resend (resend.com). Vendos API key-n te env:
//     RESEND_API_KEY. Deri sa domain-i roofonnyc.com të verifikohet te Resend,
//     email-et dërgohen nga onboarding@resend.dev (sandbox) — cakto
//     RESEND_FROM_EMAIL pasi të verifikohet domain-i për një adresë @roofonnyc.com.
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

  const lead = {
    full_name: data.full_name as string,
    email: data.email as string,
    phone: data.phone as string,
    property_type: (data.property_type as string) || "",
    service: (data.service as string) || "",
    service_date: (data.service_date as string) || "",
    message: (data.message as string) || "",
    source: (data.source as string) || "roofonnyc.com",
    submitted_at: new Date().toISOString(),
  };

  const webhook = process.env.GHL_LEAD_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;

  if (!webhook && !resendKey) {
    console.error("[lead] as GHL_LEAD_WEBHOOK_URL as RESEND_API_KEY mungojnë  lead i papërcjellë:", JSON.stringify(lead));
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  const [ghlResult, emailResult] = await Promise.allSettled([
    sendToGhl(webhook, lead),
    sendNotificationEmail(resendKey, lead),
  ]);

  const ghlOk = ghlResult.status === "fulfilled" && ghlResult.value;
  const emailOk = emailResult.status === "fulfilled" && emailResult.value;

  if (ghlResult.status === "rejected") console.error("[lead] dështoi përcjellja te GHL:", ghlResult.reason);
  if (emailResult.status === "rejected") console.error("[lead] dështoi dërgimi i email-it:", emailResult.reason);

  if (!ghlOk && !emailOk) {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

async function sendToGhl(webhook: string | undefined, lead: Record<string, string>): Promise<boolean> {
  if (!webhook) return false;
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) {
    console.error("[lead] GHL webhook ktheu", res.status);
    return false;
  }
  return true;
}

async function sendNotificationEmail(apiKey: string | undefined, lead: Record<string, string>): Promise<boolean> {
  if (!apiKey) return false;
  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL || "Roof On NYC Website <onboarding@resend.dev>";
  const { error } = await resend.emails.send({
    from,
    to: EMAIL,
    replyTo: lead.email,
    subject: `New quote request  ${lead.full_name}`,
    html: `
      <h2>New quote request from roofonnyc.com</h2>
      <p><strong>Name:</strong> ${escapeHtml(lead.full_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>
      <p><strong>Property type:</strong> ${escapeHtml(lead.property_type) || ""}</p>
      <p><strong>Service:</strong> ${escapeHtml(lead.service) || ""}</p>
      <p><strong>Preferred date:</strong> ${escapeHtml(lead.service_date) || ""}</p>
      <p><strong>Message:</strong><br>${escapeHtml(lead.message).replace(/\n/g, "<br>") || ""}</p>
      <p><strong>Source:</strong> ${escapeHtml(lead.source)}</p>
    `,
  });
  if (error) {
    console.error("[lead] Resend ktheu gabim:", error);
    return false;
  }
  return true;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}
