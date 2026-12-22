import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { isLocale, locales } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map(({ slug }) => ({ locale, slug })));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();

  return renderOgImage({
    title: project.title[locale],
    subtitle: project.description[locale],
    tags: project.tags.slice(0, 4),
  });
}
