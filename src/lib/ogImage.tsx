import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

interface OgImageProps {
  title: string;
  subtitle: string;
  tags: string[];
}

/** The share image used by every page. Rendered at build time. */
export function renderOgImage({ title, subtitle, tags }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "radial-gradient(circle at 75% 20%, #2a2463 0%, #0a0c16 55%)",
        color: "#e8eaf4",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "#8b7cf6",
            color: "#0a0c16",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          MY
        </div>
        <div style={{ fontSize: 26, color: "#a0a6bf" }}>mehmetyuksel.online</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: title.length > 24 ? 60 : 96,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div
          style={{ marginTop: 28, fontSize: 34, color: "#a0a6bf", maxWidth: 900, lineHeight: 1.35 }}
        >
          {subtitle}
        </div>
      </div>

      <div style={{ display: "flex", gap: 14 }}>
        {tags.map((tag) => (
          <div
            key={tag}
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.16)",
              fontSize: 22,
              color: "#a99dff",
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>,
    ogSize,
  );
}
