import { getDictionary } from "@/data/dictionaries";
import { site } from "@/data/site";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = `Blog — ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const t = getDictionary(isLocale(raw) ? raw : defaultLocale);

  return renderOgImage({
    title: t.blog.title,
    subtitle: t.blog.intro,
    tags: Object.values(t.blog.categories),
  });
}
