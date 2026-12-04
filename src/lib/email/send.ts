// Transactional email (4 Dec 2026: password reset links). Server-only. Docs: https://resend.com/docs/api-reference/emails/send-email
//
// Sends through the Resend REST API when RESEND_API_KEY and EMAIL_FROM are set (EMAIL_FROM like
// "BaseCamp CamSur <no-reply@your-domain>", on a domain verified in Resend). No SDK: one fetch call.
// Without them: in development the message is printed to the server console and reported as "dev", so the flow can
// be tested locally; in production it reports "unconfigured" and callers fall back to "email the gym".

export type EmailMessage = { to: string; subject: string; text: string; html: string };
export type SendResult = { status: "sent" } | { status: "dev" } | { status: "unconfigured" } | { status: "failed" };

const apiKey = () => process.env.RESEND_API_KEY?.trim() ?? "";
const from = () => process.env.EMAIL_FROM?.trim() ?? "";

/** True when real email can be sent. */
export const emailConfigured = () => Boolean(apiKey() && from());

export async function sendEmail(message: EmailMessage): Promise<SendResult> {
  if (!emailConfigured()) {
    if (process.env.NODE_ENV === "production") return { status: "unconfigured" };
    console.info(`[email:dev] To: ${message.to}\nSubject: ${message.subject}\n\n${message.text}`);
    return { status: "dev" };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey()}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: from(), to: [message.to], subject: message.subject, text: message.text, html: message.html }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("email send failed", res.status, await res.text().catch(() => ""));
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("email send failed", error);
    return { status: "failed" };
  }
}

/** Escapes text for the HTML part. */
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
