"use client";

import { useState } from "react";
import type { PostCategory } from "@/data/posts";
import { cn } from "@/lib/utils";
import { PostCard, type PostCardProps } from "./PostCard";

interface BlogListProps {
  posts: (PostCardProps & { slug: string })[];
  filters: { value: PostCategory | "all"; label: string }[];
  filterLabel: string;
}

/** Post grid with a category filter. The full list is in the static HTML; filtering is client-side. */
export function BlogList({ posts, filters, filterLabel }: BlogListProps) {
  const [active, setActive] = useState<PostCategory | "all">("all");
  const visible = active === "all" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label={filterLabel} className="mb-10 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={active === filter.value}
            onClick={() => setActive(filter.value)}
            className={cn(
              "h-9 rounded-full border px-4 text-sm transition-colors",
              active === filter.value
                ? "border-fg bg-fg text-bg"
                : "border-border text-muted hover:border-border-strong hover:text-fg",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2">
        {visible.map(({ slug, ...card }) => (
          <li key={slug}>
            <PostCard {...card} />
          </li>
        ))}
      </ul>
    </>
  );
}
