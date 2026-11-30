import { House } from "lucide-react";
import type { Metadata } from "next";
import "./globals.css";
import { getDictionary } from "@/data/dictionaries";
import { inter, jetbrainsMono } from "@/lib/fonts";
import { localeNames, locales } from "@/lib/i18n";

// Served for every unmatched URL, straight from the build output: no layout or page renders and
// no code runs on request. The requested locale isn't known here, so the page is bilingual.
export const metadata: Metadata = {
  title: "404 — Page not found · Sayfa bulunamadı",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Same blocking theme script as the main layout, so the saved theme applies here too. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" suppressHydrationWarning />
      </head>
      <body className="min-h-dvh antialiased">
        <main className="relative isolate mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0" />
            <div className="glow-accent absolute top-1/4 left-1/2 h-96 w-[36rem] -translate-x-1/2 opacity-60" />
          </div>
          <p className="font-mono text-sm tracking-[0.3em] text-accent-strong">404</p>
          <div className="mt-4 grid gap-10 sm:grid-cols-2 sm:text-left">
            {locales.map((locale) => {
              const t = getDictionary(locale).notFound;
              return (
                <section key={locale} lang={locale} aria-label={localeNames[locale]}>
                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
                  <p className="mt-3 text-muted">{t.body}</p>
                  <a
                    href={`/${locale}`}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                  >
                    <House size={16} aria-hidden="true" />
                    {t.home}
                  </a>
                </section>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
