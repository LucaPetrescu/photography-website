import fs from "node:fs";
import path from "node:path";

const TEMPLATES_DIR = path.join(process.cwd(), "emails");

export type ContactMessageData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
};

function readTemplate(file: string): string {
  return fs.readFileSync(path.join(TEMPLATES_DIR, file), "utf8");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toInlineHtml(value: string): string {
  return escapeHtml(value.trim()).replace(/\r?\n/g, "<br />");
}

function toParagraphsHtml(value: string): string {
  return value
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split(/\r?\n/).map(escapeHtml).join("<br />");
      return `<p style="margin: 0 0 12px; font-size: 15px; line-height: 1.6; color: #0a0a0a;">${lines}</p>`;
    })
    .join("");
}

function fillField(html: string, field: string, value: string): string {
  const pattern = new RegExp(
    `<p[^>]*data-field="${field}"[^>]*>[\\s\\S]*?</p\\s*>`,
  );

  return html.replace(
    pattern,
    () =>
      `<p class="value" style="border-bottom: none">${escapeHtml(value)}</p>`,
  );
}

export function renderReceiptEmail(
  data: Pick<ContactMessageData, "projectType" | "message">,
): { html: string; text: string } {
  const html = readTemplate("client-receipt-email.html")
    .replace(
      /<span[^>]*data-field="eventType"[^>]*>[\s\S]*?<\/span\s*>/,
      () => `<span>${escapeHtml(data.projectType)}</span>`,
    )
    .replace(
      /<span[^>]*data-field="message"[^>]*>[\s\S]*?<\/span\s*>/,
      () => `<span>${toInlineHtml(data.message)}</span>`,
    );

  const text = [
    "Got your message.",
    "",
    "SUMMARY",
    data.projectType,
    "",
    "YOUR MESSAGE, AS IT ARRIVED",
    data.message.trim(),
    "",
    "NEXT",
    "I will get in contact with you within 2–3 days.",
  ].join("\n");

  return { html, text };
}

export function renderIntakeEmail(data: ContactMessageData): {
  html: string;
  text: string;
} {
  let html = readTemplate("client-intake-card.html");

  const fields: Array<[string, string]> = [
    ["name", `${data.firstName} ${data.lastName}`.trim()],
    ["email", data.email],
    ["phone", data.phone],
    ["eventType", data.projectType],
  ];

  for (const [field, value] of fields) {
    html = fillField(html, field, value);
  }

  html = html.replace(
    /<!-- message:start -->[\s\S]*?<!-- message:end -->/,
    () =>
      `<!-- message:start -->${toParagraphsHtml(data.message)}<!-- message:end -->`,
  );

  const text = [
    `From: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Event type: ${data.projectType}`,
    "",
    data.message.trim(),
  ].join("\n");

  return { html, text };
}
