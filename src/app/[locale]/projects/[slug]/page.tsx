import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/blog/PostBody";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tag } from "@/components/ui/Tag";
import { getDictionary } from "@/data/dictionaries";
import { projectDetails } from "@/data/projectDetails";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { isLocale } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Every project is prerendered for every locale; any other slug is a 404 without running code.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  const title = project.title[locale];
  const description = project.description[locale];
  const path = `/${locale}/projects/${slug}`;

  return {
    title,
    description,
    keywords: project.tags,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/projects/${slug}`,
        tr: `/tr/projects/${slug}`,
        "x-default": `/en/projects/${slug}`,
      },
    },
    openGraph: { type: "article", url: path, title, description, authors: [site.name] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  const t = getDictionary(locale);

  const title = project.title[locale];
  const others = projects.filter((p) => p.slug !== project.slug);
  const repository = project.links.find((link) => link.kind === "github");

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: title,
    description: project.description[locale],
    inLanguage: locale,
    keywords: project.tags.join(", "),
    url: `${site.url}/${locale}/projects/${project.slug}`,
    image: `${site.url}${project.image.src}`,
    codeRepository: repository?.href,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      {/* JSON-LD is a data block (never executed); "<" is escaped so it cannot close the tag. */}
      <script type="application/ld+json">
        {JSON.stringify(projectSchema).replace(/</g, "\\u003c")}
      </script>

      <article id="top" className="relative isolate px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96">
          <div className="bg-grid absolute inset-0" />
        </div>

        <div className="mx-auto max-w-3xl">
          <Link
            href={`/${locale}#projects`}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t.projects.back}
          </Link>

          <header className="mt-8 border-b border-border pb-10">
            <p className="font-mono text-xs tracking-[0.12em] text-accent-strong uppercase">
              {project.category[locale]}
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-lg text-pretty text-muted">{project.description[locale]}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.projects.stack}>
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link) => {
                const isLive = link.kind === "live";
                const text = isLive ? t.projects.live : t.projects.code;
                return (
                  <ButtonLink
                    key={link.href}
                    href={link.href}
                    variant={isLive ? "primary" : "secondary"}
                    external
                    ariaLabel={`${title} — ${text} ${t.a11y.opensInNewTab}`}
                  >
                    {isLive ? null : <GithubIcon size={16} />}
                    {text}
                    {isLive ? <ArrowUpRight size={16} aria-hidden="true" /> : null}
                  </ButtonLink>
                );
              })}
            </div>
          </header>

          <Image
            src={project.image.src}
            alt={project.image.alt[locale]}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 768px) 768px, 100vw"
            preload
            className="mt-10 h-auto w-full rounded-2xl border border-border"
          />

          <div className="pt-6">
            <PostBody blocks={projectDetails[project.slug][locale]} noteLabel={t.blog.note} />
          </div>
        </div>
      </article>

      <section
        aria-labelledby="more-title"
        className="mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6"
      >
        <h2 id="more-title" className="mb-8 text-2xl font-semibold tracking-tight">
          {t.projects.moreTitle}
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${locale}/projects/${p.slug}`}
                className="block h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <span className="font-mono text-[11px] tracking-[0.12em] text-subtle uppercase">
                  {p.category[locale]}
                </span>
                <span className="mt-3 block text-lg font-semibold tracking-tight">
                  {p.title[locale]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
