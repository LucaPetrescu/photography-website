import { notFound } from "next/navigation";

/** Catch unmatched paths inside a locale so the localized not-found renders. */
export default function CatchAllPage() {
  notFound();
}
