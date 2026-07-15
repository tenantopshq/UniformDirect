import { Resend } from "resend";
import type { ContactFormValues } from "./validation";
import type { PilotFormValues } from "./validation";

let resendClient: Resend | null = null;

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      "[UniformDirect] RESEND_API_KEY is not set. Emails will not be sent. " +
        "Add RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL to your " +
        ".env.local file to enable email delivery in development."
    );
    return null;
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

function layout(title: string, bodyHtml: string) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:32px;background:#F7F5F0;font-family:Helvetica,Arial,sans-serif;color:#101C2E;">
    <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E3DFD5;">
      <tr>
        <td style="background:#101C2E;padding:20px 28px;">
          <span style="color:#F7F5F0;font-size:18px;letter-spacing:0.02em;font-weight:600;">UniformDirect</span>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <h1 style="font-size:18px;margin:0 0 16px;">${title}</h1>
          ${bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #E3DFD5;color:#526071;font-size:12px;">
          UniformDirect is currently developing its service and engaging with prospective pilot partners.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function row(label: string, value: string) {
  return `<p style="margin:0 0 10px;font-size:14px;line-height:1.5;"><strong style="color:#17365D;">${label}:</strong> ${value}</p>`;
}

export function contactInternalEmail(data: ContactFormValues) {
  const body = [
    row("Name", data.name),
    row("Work email", data.email),
    row("Organisation", data.organisation),
    row("Role", data.role),
    row("Country", data.country),
    row("Subject", data.subject),
    row("Message", data.message.replace(/\n/g, "<br/>")),
  ].join("");
  return {
    subject: `New contact enquiry — ${data.organisation}`,
    html: layout("New contact enquiry", body),
  };
}

export function pilotInternalEmail(data: PilotFormValues) {
  const body = [
    row("Full name", data.fullName),
    row("Work email", data.workEmail),
    row("Institution", data.institutionName),
    row("Country / City", `${data.country}, ${data.city}`),
    row("Role", data.role),
    row("Institution type", data.institutionType),
    row("Approx. population", data.population),
    row("Current arrangement", data.currentArrangement.replace(/\n/g, "<br/>")),
    row("Biggest challenge", data.biggestChallenge.replace(/\n/g, "<br/>")),
    row("Supplier review timeline", data.reviewTimeline),
    data.message ? row("Message", data.message.replace(/\n/g, "<br/>")) : "",
  ].join("");
  return {
    subject: `New pilot interest — ${data.institutionName}`,
    html: layout("New pilot programme interest", body),
  };
}

export function acknowledgementEmail(recipientName: string, kind: "contact" | "pilot") {
  const body =
    kind === "pilot"
      ? `<p style="font-size:14px;line-height:1.6;">Thank you for your interest in becoming a UniformDirect pilot partner. We have received your submission and will be in touch to arrange an introductory call.</p>`
      : `<p style="font-size:14px;line-height:1.6;">Thank you for contacting UniformDirect. We have received your message and will respond as soon as we can.</p>`;
  return {
    subject:
      kind === "pilot"
        ? "We've received your pilot programme interest"
        : "We've received your message",
    html: layout(`Hello ${recipientName || "there"}`, body),
  };
}

export async function sendMail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean }> {
  const client = getResendClient();
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!client || !from) {
    console.warn(
      "[UniformDirect] Skipping email send (missing RESEND_API_KEY or CONTACT_FROM_EMAIL).",
      { to: params.to, subject: params.subject }
    );
    return { sent: false };
  }

  try {
    await client.emails.send({
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });
    return { sent: true };
  } catch (error) {
    console.error("[UniformDirect] Failed to send email:", error);
    return { sent: false };
  }
}
