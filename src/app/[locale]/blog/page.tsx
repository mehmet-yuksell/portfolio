import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogList } from "@/components/blog/BlogList";
import { postCardProps } from "@/components/blog/cardProps";
import { getDictionary } from "@/data/dictionaries";
import { postCategories, posts } from "@/data/posts";
import { isLocale } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const description = t.blog.intro;

  return {
    title: t.blog.title,
    description,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: { en: "/en/blog", tr: "/tr/blog", "x-default": "/en/blog" },
    },
    openGraph: { url: `/${locale}/blog`, title: t.blog.title, description },
    twitter: { card: "summary_large_image", title: t.blog.title, description },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  const filters = [
    { value: "all" as const, label: t.blog.all },
    ...postCategories.map((c) => ({ value: c, label: t.blog.categories[c] })),
  ];

  return (
    <section
      id="top"
      aria-labelledby="blog-title"
      className="relative isolate mx-auto max-w-6xl px-4 pt-32 pb-24 sm:px-6 sm:pt-40 sm:pb-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="glow-accent absolute top-10 left-1/4 h-80 w-[32rem] opacity-50" />
      </div>

      <header className="mb-12 max-w-2xl sm:mb-16">
        <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent-strong uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {t.blog.label}
        </p>
        <h1 id="blog-title" className="text-4xl font-bold tracking-tight sm:text-6xl">
          {t.blog.title}
        </h1>
        <p className="mt-4 text-base text-pretty text-muted sm:text-lg">{t.blog.intro}</p>
      </header>

      <BlogList
        posts={posts.map((post) => postCardProps(post, locale, t))}
        filters={filters}
        filterLabel={t.blog.filterLabel}
      />
    </section>
  );
}
