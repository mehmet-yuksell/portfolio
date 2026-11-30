"use client";

import { motion } from "motion/react";

interface TerminalCardProps {
  title: string;
  label: string;
  modules: { name: string; tools: string[] }[];
}

const ease = [0.22, 1, 0.36, 1] as const;

export function TerminalCard({ title, label, modules }: TerminalCardProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease }}
      className="relative"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="glow-accent absolute -inset-10 -z-10 opacity-70 blur-2xl"
      />
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated/80 shadow-2xl shadow-black/20 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <figcaption className="ml-3 truncate font-mono text-xs text-subtle">{title}</figcaption>
        </div>

        <div className="space-y-5 p-5 font-mono text-[13px] sm:p-6">
          <p>
            <span className="text-accent-strong">$</span> python skills.py --profile
          </p>
          <p className="text-subtle">
            <span className="text-success">✓</span> loaded {modules.length} modules
          </p>

          <ul className="divide-y divide-border border-y border-border">
            {modules.map((module, i) => (
              <motion.li
                key={module.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.12, ease }}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3"
              >
                <span className="flex items-baseline gap-2 text-fg">
                  <span aria-hidden="true" className="text-accent-strong">
                    ▸
                  </span>
                  {module.name}
                </span>
                <span className="text-subtle">{module.tools.join(" · ")}</span>
              </motion.li>
            ))}
          </ul>

          <p>
            <span className="text-accent-strong">$</span>{" "}
            <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-accent-strong" />
          </p>
        </div>
      </div>
    </motion.figure>
  );
}
