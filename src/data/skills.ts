import type { Localized } from "@/lib/i18n";

export interface Skill {
  name: Localized;
  icon: "chart" | "database" | "sparkles";
  description: Localized;
}

/** Three plain skill cards about working with data. No job titles or proficiency levels. */
export const skills: Skill[] = [
  {
    name: { en: "Data with Python", tr: "Python ile veri" },
    icon: "chart",
    description: {
      en: "I collect and clean data with pandas, then turn it into dashboards like the BIST 100 panel.",
      tr: "Veriyi pandas ile topluyor, temizliyor ve BIST 100 paneli gibi ekranlara dönüştürüyorum.",
    },
  },
  {
    name: { en: "SQL", tr: "SQL" },
    icon: "database",
    description: {
      en: "I store and query data in PostgreSQL and SQL Server.",
      tr: "Veriyi PostgreSQL ve SQL Server'da saklıyor ve sorguluyorum.",
    },
  },
  {
    name: { en: "AI", tr: "Yapay zekâ" },
    icon: "sparkles",
    description: {
      en: "I'm learning machine learning and language models, and I write about it on my blog.",
      tr: "Makine öğrenmesi ve dil modellerini öğreniyor, notlarımı blogda paylaşıyorum.",
    },
  },
];

/** The hero terminal card: the two areas the work is aimed at, with no levels or tool lists. */
export const terminalModules: Localized[] = [
  { en: "AI", tr: "Yapay Zekâ" },
  { en: "Data", tr: "Veri" },
];

/** Smaller tools shown as chips under the skill grid. */
export const toolbox: string[] = [
  "pandas",
  "NumPy",
  "Streamlit",
  "pytest",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "NestJS",
  "PostgreSQL",
  "Flutter",
  "Docker",
  "Linux",
];
