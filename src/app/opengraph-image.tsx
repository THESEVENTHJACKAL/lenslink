import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "LensLink | Find and book the right photographer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#0a101a",
          color: "#ecf2f8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "24px", height: "24px", borderRadius: "999px", background: "#8be3d1" }} />
          <span style={{ fontSize: "40px", fontWeight: 600, letterSpacing: "-0.03em" }}>
            {siteConfig.name}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "76px", fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.05 }}>
            Book the photographer whose work feels right.
          </div>
          <div style={{ fontSize: "30px", color: "#a6b3c4" }}>
            Compare styles, packages, and reviews for any shoot.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "22px", color: "#8be3d1", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Photographer bookings
        </div>
      </div>
    ),
    size,
  );
}
