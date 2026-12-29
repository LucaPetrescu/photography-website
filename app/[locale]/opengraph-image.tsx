import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/siteConfig";
import { routing } from "@/i18n/routing";

export const alt = siteConfig.brand;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function OpengraphImage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "opengraph" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        background: "#0a0a0a",
        padding: "80px",
        color: "#ffffff",
        fontFamily: "Space Grotesk, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 22,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#888888",
          marginBottom: 24,
        }}
      >
        {t("eyebrow")}
      </div>
      <div style={{ fontSize: 84, fontWeight: 400, lineHeight: 1.05 }}>
        {siteConfig.name}
      </div>
      <div style={{ fontSize: 28, color: "#888888", marginTop: 20 }}>
        {t("footer")}
      </div>
    </div>,
    { ...size },
  );
}
