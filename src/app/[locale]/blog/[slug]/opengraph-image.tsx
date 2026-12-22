import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { isLocale, locales } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map(({ slug }) => ({ locale, slug })));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!isLocale(locale) || !post) notFound();

  return renderOgImage({
    title: post.title[locale],
    subtitle: post.summary[locale],
    tags: post.tags.slice(0, 4),
  });
}
