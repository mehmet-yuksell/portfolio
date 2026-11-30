import type { Dictionary } from "@/data/dictionaries";
import { formatPostDate, readingTime, type Post } from "@/data/posts";
import type { Locale } from "@/lib/i18n";
import type { PostCardProps } from "./PostCard";

/** Everything a post card needs, already localized (so it can be passed to client components). */
export function postCardProps(
  post: Post,
  locale: Locale,
  t: Dictionary,
): PostCardProps & { slug: string } {
  return {
    slug: post.slug,
    href: `/${locale}/blog/${post.slug}`,
    title: post.title[locale],
    summary: post.summary[locale],
    category: post.category,
    categoryLabel: t.blog.categories[post.category],
    date: post.date,
    dateLabel: formatPostDate(post.date, locale),
    readTime: `${readingTime(post, locale)} ${t.blog.minRead}`,
    tags: post.tags,
  };
}
