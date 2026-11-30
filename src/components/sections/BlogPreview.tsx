import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { postCardProps } from "@/components/blog/cardProps";
import { PostCard } from "@/components/blog/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/data/dictionaries";
import { posts } from "@/data/posts";
import type { Locale } from "@/lib/i18n";

/** The latest posts on the home page, linking to the full blog. */
export function BlogPreview({ locale, t }: { locale: Locale; t: Dictionary }) {
  const latest = posts.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section
      id="blog"
      aria-labelledby="blog-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <SectionHeading
        id="blog"
        label={t.blog.latestLabel}
        title={t.blog.latestTitle}
        intro={t.blog.intro}
      />

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {latest.map((post, i) => {
          const { slug, ...card } = postCardProps(post, locale, t);
          return (
            <Reveal as="li" key={slug} delay={i * 0.08}>
              <PostCard {...card} />
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-10">
        <Link
          href={`/${locale}/blog`}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-sm font-medium transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-surface-hover"
        >
          {t.blog.viewAll}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
