import { Info } from "lucide-react";
import type { ReactNode } from "react";
import type { Block } from "@/data/posts";

/** Renders `code` and **bold** inside a line of text. Everything else stays plain text. */
function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      parts.push(
        <code
          key={match.index}
          className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-fg"
        >
          {match[1]}
        </code>,
      );
    } else {
      parts.push(
        <strong key={match.index} className="font-semibold text-fg">
          {match[2]}
        </strong>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function PostBody({ blocks, noteLabel }: { blocks: Block[]; noteLabel: string }) {
  return (
    <div className="space-y-6 text-base leading-relaxed text-muted sm:text-[17px]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className="text-pretty">
                <Inline text={block.text} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                className="pt-6 text-2xl font-semibold tracking-tight text-balance text-fg"
              >
                {block.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-3 pl-1">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    <span>
                      <Inline text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <figure
                key={i}
                className="overflow-hidden rounded-xl border border-border bg-bg-elevated"
              >
                <figcaption className="border-b border-border px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-subtle uppercase">
                  {block.lang}
                </figcaption>
                <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-fg">
                  <code>{block.code}</code>
                </pre>
              </figure>
            );
          case "note":
            return (
              <aside
                key={i}
                aria-label={noteLabel}
                className="flex gap-3 rounded-xl border border-border bg-surface p-4 text-fg"
              >
                <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-strong" />
                <p>
                  <Inline text={block.text} />
                </p>
              </aside>
            );
        }
      })}
    </div>
  );
}
