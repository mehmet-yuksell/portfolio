import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { postCardProps } from "@/components/blog/cardProps";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { getDictionary } from "@/data/dictionaries";
import { formatPostDate, getPost, posts, readingTime } from "@/data/posts";
import { site } from "@/data/site";
import { isLocale } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Every post is prerendered for every locale; any other slug is a 404 without running code.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!isLocale(locale) || !post) return {};
  const title = post.title[locale];
  const description = post.summary[locale];
  const path = `/${locale}/blog/${slug}`;

  return {
    title,
    description,
    keywords: post.tags,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/blog/${slug}`,
        tr: `/tr/blog/${slug}`,
        "x-default": `/en/blog/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      publishedTime: post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!isLocale(locale) || !post) notFound();
  const t = getDictionary(locale);

  const title = post.title[locale];
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: post.summary[locale],
    datePublished: post.date,
    inLanguage: locale,
    keywords: post.tags.join(", "),
    url: `${site.url}/${locale}/blog/${post.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      {/* JSON-LD is a data block (never executed); "<" is escaped so it cannot close the tag. */}
      <script type="application/ld+json">
        {JSON.stringify(articleSchema).replace(/</g, "\\u003c")}
      </script>

      <article id="top" className="relative isolate px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96">
          <div className="bg-grid absolute inset-0" />
        </div>

        <div className="mx-auto max-w-3xl">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t.blog.back}
          </Link>

          <header className="mt-8 border-b border-border pb-10">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.12em] text-subtle uppercase">
              <span className="text-accent-strong">{t.blog.categories[post.category]}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
              <span aria-hidden="true">·</span>
              <span>
                {readingTime(post, locale)} {t.blog.minRead}
              </span>
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-lg text-pretty text-muted">{post.summary[locale]}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] leading-none text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <div className="pt-10">
            <PostBody blocks={post.content[locale]} noteLabel={t.blog.note} />
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section
          aria-labelledby="more-title"
          className="mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6"
        >
          <h2 id="more-title" className="mb-8 text-2xl font-semibold tracking-tight">
            {t.blog.moreTitle}
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {more.map((p) => {
              const { slug: key, ...card } = postCardProps(p, locale, t);
              return (
                <li key={key}>
                  <PostCard {...card} />
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
