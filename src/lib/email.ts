import { env } from "cloudflare:workers";
import { site } from "../site";

/**
 * Sends a contact form message to site.email; replying answers the visitor.
 * EMAIL_MODE=console: only logged (development ONLY).
 * EMAIL_MODE=resend: sent through the Resend API (secret RESEND_API_KEY), from
 * EMAIL_FROM_ADDRESS on a domain verified in Resend.
 * In Finnish: the owner reads it.
 */
export async function sendContactMessage(msg: { name: string; email: string; message: string; lang: string }): Promise<void> {
  const subject = `Yhteydenotto sivustolta: ${msg.name}`.replace(/[\r\n]+/g, " ").slice(0, 150);
  const text =
    `${msg.message}\n\n– ${msg.name} <${msg.email}>\n\n` +
    `Lähetetty sivuston ${site.url} yhteydenottolomakkeella (kieli: ${msg.lang}). Vastaa tähän viestiin, niin vastaus menee lähettäjälle.`;
  if (env.EMAIL_MODE !== "resend") {
    console.log(`[dev mode] Contact message to ${site.email}: ${subject}\n${text}`);
    return;
  }
  if (!env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is missing");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `"${site.name}" <${env.EMAIL_FROM_ADDRESS}>`,
      reply_to: msg.email,
      to: site.email,
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Sending email failed: ${res.status}`);
}
