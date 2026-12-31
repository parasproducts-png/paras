import type { Enquiry, SiteSettings } from "./types";
import { buildWhatsAppUrl } from "./utils";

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
    entry.productName ? `Product: ${entry.productName}${entry.productSku ? ` (${entry.productSku})` : ""}` : null,
    entry.quantity ? `Quantity: ${entry.quantity}` : null,
    entry.shadeRef ? `Shade Ref: ${entry.shadeRef}${entry.shadeHex ? ` (${entry.shadeHex})` : ""}` : null,
    entry.finishType ? `System/Finish: ${entry.finishType}` : null,
    entry.substrate ? `Substrate: ${entry.substrate}` : null,
    `Message: ${entry.message}`,
  ];
  return lines.filter(Boolean).join("\n");
}

/**
 * Best-effort owner notifications after an enquiry is persisted in Neon DB.
 * - Email via Resend HTTP API when `RESEND_API_KEY` is configured.
 * - Webhook POST (OpenWA server, n8n, Zapier, Make, or WhatsApp Cloud API bridge)
 *   when `ENQUIRY_WEBHOOK_URL` is configured.
 * Never throws so database saves always succeed.
 */
export async function notifyOwnerOfEnquiry(
  entry: Enquiry,
  settings: SiteSettings
): Promise<{ emailSent: boolean; webhookSent: boolean; whatsappUrl: string }> {
  const summaryText = formatEnquirySummary(entry);
  const plainText = summaryText.replace(/\*/g, "");
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, plainText);

  let emailSent = false;
  let webhookSent = false;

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
      // Non-blocking: enquiry is already saved in DB.
    }
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "enquiry.created",
          enquiry: entry,
          toWhatsApp: settings.whatsappNumber,
          toEmail: settings.email,
          whatsappText: summaryText,
          whatsappUrl,
        }),
        signal: AbortSignal.timeout(6000),
      });
      webhookSent = res.ok;
    } catch {
      // Non-blocking: enquiry is already saved in DB.
    }
  }

  return { emailSent, webhookSent, whatsappUrl };
}
