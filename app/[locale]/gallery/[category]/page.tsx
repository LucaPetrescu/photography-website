import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { listFolders, listPhotos } from "@/lib/localImages";
import { categoryLabelFromMap } from "@/lib/folderLabel";
import { shuffled } from "@/lib/shuffle";
import { Container } from "@/components/ui/Container";
import { PhotoWall } from "@/components/gallery/PhotoWall";
import { routing } from "@/i18n/routing";
import { localeFromParams } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

export function generateStaticParams() {
  // Events has its own page at /gallery/events (folder-per-event archive).
  const folders = listFolders().filter((folder) => folder !== "events");
  return routing.locales.flatMap((locale) =>
    folders.map((category) => ({ locale, category })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const locale = await localeFromParams(params);
  const [tMeta, messages] = await Promise.all([
    getTranslations({ locale, namespace: "metadata" }),
    getMessages({ locale }),
  ]);
  const categoryLabels: Record<string, string> = messages.gallery.categories;
  const label = categoryLabelFromMap(category, categoryLabels);

  return buildMetadata({
    locale,
    path: `/gallery/${category}`,
    title: label,
    description: tMeta("categoryDescription", { category: label }),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const locale = await localeFromParams(params);
  setRequestLocale(locale);

  const folders = listFolders();
  if (!folders.includes(category)) notFound();

  const [photos, messages, t, tCommon] = await Promise.all([
    // Shuffled once at build time: the order is fixed per deploy, which is
    // fine because adding photos already requires one.
    listPhotos(category).then((list) => shuffled(list)),
    getMessages(),
    getTranslations("gallery"),
    getTranslations("common"),
  ]);
  const categoryLabels: Record<string, string> = messages.gallery.categories;
  const label = categoryLabelFromMap(category, categoryLabels);

  return (
    <main id="main" className="pt-16">
      <Container className="pb-4 pt-12">
        <p className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-h1 font-normal">{label}</h1>
        <p className="mt-2 text-[0.8125rem] text-muted">
          {tCommon("photoCount", { count: photos.length })}
        </p>
      </Container>

      <div className="px-4 pb-16 pt-6 md:px-8">
        <PhotoWall photos={photos} />
      </div>
    </main>
  );
}
