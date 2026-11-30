import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PostCategory } from "@/data/posts";

export interface PostCardProps {
  href: string;
  title: string;
  summary: string;
  category: PostCategory;
  categoryLabel: string;
  date: string;
  dateLabel: string;
  readTime: string;
  tags: string[];
}

export function PostCard({
  href,
  title,
  summary,
  category,
  categoryLabel,
  date,
  dateLabel,
  readTime,
  tags,
}: PostCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_20px_60px_-20px_var(--glow)]">
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.12em] text-subtle uppercase">
        <span
          className={
            category === "ai"
              ? "rounded-full border border-accent/40 px-2.5 py-1 text-accent-strong"
              : "rounded-full border border-border-strong px-2.5 py-1 text-fg"
          }
        >
          {categoryLabel}
        </span>
        <span>{readTime}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-balance">
        <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
          {title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <div className="space-y-2">
          <p className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border px-2 py-1 font-mono text-[11px] leading-none text-muted"
              >
                {tag}
              </span>
            ))}
          </p>
          <time dateTime={date} className="block text-xs text-subtle">
            {dateLabel}
          </time>
        </div>
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors group-hover:border-accent group-hover:text-accent-strong"
        >
          <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  );
}
