import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "./i18n";

/**
 * The CV for a locale, or null while there is no file, which hides the download button. Checked at
 * build time: add `public/cv/mehmet-yuksel-cv-en.pdf` and `-tr.pdf` to show it.
 */
export function cvHref(locale: Locale): string | null {
  const file = `mehmet-yuksel-cv-${locale}.pdf`;
  return existsSync(join(process.cwd(), "public", "cv", file)) ? `/cv/${file}` : null;
}
