import type { Enquiry, SiteSettings } from "./types";
import { buildWhatsAppUrl } from "./utils";

function resolveOwnerWhatsappDigits(fallback: string): string {
  const raw =
    process.env.OWNER_WHATSAPP_NUMBER?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    fallback ||
    "917587653077";
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "917587653077";
  return digits.length === 10 ? `91${digits}` : digits;
}

export function formatEnquirySummary(entry: Enquiry): string {
  const heading =
    entry.type === "ink-kitchen"
      ? "New Ink Matching Centre Request"
      : entry.type === "general"
        ? "New Website Enquiry"
        : "New B2B Quotation Request";

  const lines = [
    `*${heading}*`,
    `ID: ${entry.id}`,
    `Name: ${entry.name}`,
    `Company: ${entry.company}`,
    `Phone: ${entry.phone}`,
    `Email: ${entry.email}`,
    entry.city ? `City: ${entry.city}` : null,
    entry.productName
      ? `Product: ${entry.productName}${entry.productSku ? ` (${entry.productSku})` : ""}`
      : null,
    entry.quantity ? `Quantity: ${entry.quantity}` : null,
    entry.shadeRef
      ? `Shade Ref: ${entry.shadeRef}${entry.shadeHex ? ` (${entry.shadeHex})` : ""}`
      : null,
    entry.finishType ? `System/Finish: ${entry.finishType}` : null,
    entry.substrate ? `Substrate: ${entry.substrate}` : null,
    `Message: ${entry.message}`,
  ];
  return lines.filter(Boolean).join("\n");
}

/**
 * Best-effort owner notifications after an enquiry is persisted in Neon DB / /admin.
 * Recipient WhatsApp number is dynamically resolved from:
 *   OWNER_WHATSAPP_NUMBER -> NEXT_PUBLIC_WHATSAPP_NUMBER -> settings.whatsappNumber
 *
 * Supported channels (all non-blocking — database save always succeeds):
 * - OpenWA direct send: `OPENWA_URL` + `OPENWA_API_KEY` + `OPENWA_SESSION_ID`
 * - Email via Resend HTTP API: `RESEND_API_KEY`
 * - Generic Webhook POST (n8n / Zapier / Make / Cloud API bridge): `ENQUIRY_WEBHOOK_URL`
 */
export async function notifyOwnerOfEnquiry(
  entry: Enquiry,
  settings: SiteSettings
): Promise<{
  emailSent: boolean;
  openwaSent: boolean;
  webhookSent: boolean;
  whatsappUrl: string;
}> {
  const summaryText = formatEnquirySummary(entry);
  const plainText = summaryText.replace(/\*/g, "");
  const ownerDigits = resolveOwnerWhatsappDigits(settings.whatsappNumber);
  const whatsappUrl = buildWhatsAppUrl(ownerDigits, plainText);

  let emailSent = false;
  let openwaSent = false;
  let webhookSent = false;

  // 1. Direct OpenWA WhatsApp automation
  const openwaBase = process.env.OPENWA_URL?.trim().replace(/\/+$/, "");
  const openwaKey = process.env.OPENWA_API_KEY?.trim();
  const openwaSession = process.env.OPENWA_SESSION_ID?.trim() || "default";
  if (openwaBase && openwaKey) {
    try {
      const endpoint = `${openwaBase}/api/sessions/${encodeURIComponent(openwaSession)}/messages/send-text`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": openwaKey,
        },
        body: JSON.stringify({
          chatId: `${ownerDigits}@c.us`,
          text: summaryText,
        }),
        signal: AbortSignal.timeout(8000),
      });
      openwaSent = res.ok;
      if (!res.ok) {
        console.warn(`[notify] OpenWA returned HTTP ${res.status} for ${entry.id}`);
      }
    } catch (err) {
      console.warn(
        `[notify] OpenWA unreachable for ${entry.id}:`,
        err instanceof Error ? err.message : err
      );
    }
  }

  // 2. Resend Email notification
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const toEmail = process.env.ENQUIRY_NOTIFY_EMAIL?.trim() || settings.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "Paras Products <onboarding@resend.dev>";
    const subject = `[Paras Products] ${
      entry.type === "ink-kitchen"
        ? "Shade Match"
        : entry.type === "general"
          ? "Enquiry"
          : "Quotation"
    } — ${entry.company} (${entry.productName || entry.shadeRef || entry.name})`;

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: entry.email,
          subject,
          text: `${plainText}\n\nOpen WhatsApp reply: ${whatsappUrl}`,
        }),
        signal: AbortSignal.timeout(6000),
      });
      emailSent = res.ok;
    } catch {
      // Non-blocking
    }
  }

  // 3. Optional generic webhook (n8n / Make / Zapier / Cloud API bridge)
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "enquiry.created",
          enquiry: entry,
          toWhatsApp: ownerDigits,
          toEmail: settings.email,
          whatsappText: summaryText,
          whatsappUrl,
        }),
        signal: AbortSignal.timeout(6000),
      });
      webhookSent = res.ok;
    } catch {
      // Non-blocking
    }
  }

  return { emailSent, openwaSent, webhookSent, whatsappUrl };
}
