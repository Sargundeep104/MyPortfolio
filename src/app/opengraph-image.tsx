import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = "Sargundeep Singh, Full Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 88,
        borderLeft: "18px solid #aaa5ff",
        background: "#10121b",
        color: "#f2f3fb",
      }}
    >
      <div
        style={{
          display: "flex",
          background: "#aaa5ff",
          color: "#17152b",
          padding: "16px 22px",
          borderRadius: 16,
          fontSize: 30,
          fontWeight: 700,
          alignSelf: "flex-start",
        }}
      >
        SS
      </div>
      <div style={{ fontSize: 80, fontWeight: 700, marginTop: 32 }}>
        {profile.name}
      </div>
      <div style={{ color: "#aaa5ff", fontSize: 39, marginTop: 10 }}>
        {profile.role}
      </div>
      <div style={{ color: "#b7bbcf", fontSize: 30, marginTop: 22 }}>
        Software Development Engineer · Generative AI
      </div>
    </div>,
    size,
  );
}
