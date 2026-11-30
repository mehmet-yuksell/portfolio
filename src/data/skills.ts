import type { Localized } from "@/lib/i18n";

export interface Skill {
  name: Localized;
  icon: "pipeline" | "chart" | "database" | "dashboard" | "brain" | "sparkles";
  description: Localized;
}

/** Skill cards, all on data engineering and AI. No proficiency levels are shown. */
export const skills: Skill[] = [
  {
    name: { en: "Data Engineering", tr: "Veri Mühendisliği" },
    icon: "pipeline",
    description: {
      en: "ETL pipelines in Python that collect, clean and load data reliably. The field I'm heading into.",
      tr: "Veriyi toplayan, temizleyen ve güvenilir şekilde yükleyen Python ETL hatları. Yöneldiğim alan.",
    },
  },
  {
    name: { en: "Data Analysis", tr: "Veri Analizi" },
    icon: "chart",
    description: {
      en: "pandas and NumPy for cleaning, exploring and turning data into decisions.",
      tr: "Veriyi temizlemek, keşfetmek ve karara dönüştürmek için pandas ve NumPy.",
    },
  },
  {
    name: { en: "SQL & Databases", tr: "SQL ve Veritabanları" },
    icon: "database",
    description: {
      en: "Querying and modelling data in PostgreSQL and SQL Server, with joins, CTEs and window functions.",
      tr: "PostgreSQL ve SQL Server'da join, CTE ve pencere fonksiyonlarıyla veri sorgulama ve modelleme.",
    },
  },
  {
    name: { en: "Data Visualization", tr: "Veri Görselleştirme" },
    icon: "dashboard",
    description: {
      en: "Interactive dashboards with Streamlit and Plotly, like the BIST 100 analysis panel.",
      tr: "BIST 100 analiz paneli gibi, Streamlit ve Plotly ile etkileşimli paneller.",
    },
  },
  {
    name: { en: "Machine Learning", tr: "Makine Öğrenmesi" },
    icon: "brain",
    description: {
      en: "Training and evaluating models with scikit-learn, with honest validation and no data leakage.",
      tr: "scikit-learn ile model eğitmek ve değerlendirmek; dürüst doğrulama, veri sızıntısı yok.",
    },
  },
  {
    name: { en: "Generative AI & LLMs", tr: "Üretken YZ ve LLM" },
    icon: "sparkles",
    description: {
      en: "Building with large language models: prompting, embeddings and retrieval-augmented generation (RAG).",
      tr: "Büyük dil modelleriyle geliştirme: prompt tasarımı, embedding ve getirme destekli üretim (RAG).",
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
