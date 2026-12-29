import fs from "node:fs";
import path from "node:path";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const TEMPLATES_DIR = path.join(process.cwd(), "emails");

const TEMPLATE_FILES = {
  intake: "client-intake-card.html",
  receipt: "client-receipt-email.html",
} as const;

export type ContactMessageData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
};

function readTemplate(locale: Locale, file: string): string {
  return fs.readFileSync(path.join(TEMPLATES_DIR, locale, file), "utf8");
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

export async function renderReceiptEmail(
  data: Pick<ContactMessageData, "projectType" | "message">,
  locale: Locale,
): Promise<{ html: string; text: string }> {
  const t = await getTranslations({ locale, namespace: "emails.receipt" });

  const html = readTemplate(locale, TEMPLATE_FILES.receipt)
    .replace(
      /<span[^>]*data-field="eventType"[^>]*>[\s\S]*?<\/span\s*>/,
      () => `<span>${escapeHtml(data.projectType)}</span>`,
    )
    .replace(
      /<span[^>]*data-field="message"[^>]*>[\s\S]*?<\/span\s*>/,
      () => `<span>${toInlineHtml(data.message)}</span>`,
    );

  const text = [
    t("title"),
    "",
    t("summary"),
    data.projectType,
    "",
    t("messageLabel"),
    data.message.trim(),
    "",
    t("nextLabel"),
    t("nextBody"),
  ].join("\n");

  return { html, text };
}

export async function renderIntakeEmail(
  data: ContactMessageData,
  locale: Locale,
): Promise<{ html: string; text: string }> {
  const t = await getTranslations({ locale, namespace: "emails.intake" });

  let html = readTemplate(locale, TEMPLATE_FILES.intake);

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
    `${t("from")}: ${data.firstName} ${data.lastName}`,
    `${t("email")}: ${data.email}`,
    `${t("phone")}: ${data.phone}`,
    `${t("eventType")}: ${data.projectType}`,
    "",
    data.message.trim(),
  ].join("\n");

  return { html, text };
}
