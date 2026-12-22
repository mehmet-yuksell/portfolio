import { getDictionary } from "@/data/dictionaries";
import { site } from "@/data/site";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = `${site.name} — Portfolio`;
export const size = ogSize;
export const contentType = "image/png";

// Rendered once per locale at build time (no function runs when the image is requested).
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;

  return renderOgImage({
    title: site.name,
    subtitle: getDictionary(locale).hero.role,
    tags: ["Python", "Data", "AI", "Web"],
  });
}
