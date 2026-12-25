import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="pt-16">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="text-eyebrow font-medium uppercase text-accent">404</p>
        <h1 className="mt-2 max-w-[18ch] font-display text-h1 font-normal">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-[46ch] text-body-lg text-muted">{t("body")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="primary">
            {t("home")}
          </Button>
          <Button href="/gallery" variant="ghost">
            {t("gallery")}
          </Button>
        </div>
      </Container>
    </div>
  );
}
