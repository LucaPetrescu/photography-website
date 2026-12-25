import { redirect } from "next/navigation";
import { localeFromParams } from "@/i18n/server";
import { localePath } from "@/lib/localePath";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProjectsPage({ params }: Props) {
  const locale = await localeFromParams(params);
  redirect(localePath(locale, "/gallery"));
}
