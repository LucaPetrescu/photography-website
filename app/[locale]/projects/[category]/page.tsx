import { redirect } from "next/navigation";
import { localeFromParams } from "@/i18n/server";
import { localePath } from "@/lib/localePath";

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

export default async function ProjectsCategoryRedirect({ params }: Props) {
  const { category } = await params;
  const locale = await localeFromParams(params);
  redirect(localePath(locale, `/gallery/${category}`));
}
