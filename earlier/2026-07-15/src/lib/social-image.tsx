import { ImageResponse } from "next/og";

export const socialImageSize = { width: 1200, height: 630 };

export function createSocialImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        background: "#070b14",
        color: "#f4f6fb",
        padding: "68px 76px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage:
            "linear-gradient(rgba(132,144,255,.11) 1px, transparent 1px), linear-gradient(90deg, rgba(132,144,255,.11) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          right: -80,
          top: -230,
          borderRadius: 999,
          display: "flex",
          background:
            "radial-gradient(circle, rgba(142,148,255,.42), rgba(7,11,20,0) 68%)",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 54,
            height: 54,
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(145,151,255,.7)",
            color: "#9da2ff",
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          AA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#a8aec2",
              fontSize: 18,
              letterSpacing: 2.8,
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </span>
          <span style={{ marginTop: 5, color: "#70778c", fontSize: 15 }}>
            anant-arora-portfolio.vercel.app
          </span>
        </div>
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          maxWidth: 1000,
        }}
      >
        <h1
          style={{
            margin: 0,
            maxWidth: 960,
            fontSize: title.length > 46 ? 58 : 72,
            lineHeight: 0.98,
            letterSpacing: -3.5,
            fontWeight: 700,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: "26px 0 0",
            maxWidth: 830,
            color: "#a8aec2",
            fontSize: 23,
            lineHeight: 1.45,
          }}
        >
          {description}
        </p>
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#6f7690",
          fontSize: 16,
          letterSpacing: 1.6,
          textTransform: "uppercase",
        }}
      >
        <span>Full-stack + AI developer</span>
        <span style={{ color: "#9da2ff" }}>Living workbench / 2026</span>
      </div>
    </div>,
    socialImageSize,
  );
}
