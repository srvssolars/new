import { ImageResponse } from "next/og";

export const alt = "VIRSA COUTURE — heirloom craft, worn today";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#242020",
          color: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 8, height: 64, backgroundColor: "#D6BD98" }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 8,
              color: "#D6BD98",
              textTransform: "uppercase",
            }}
          >
            Couture house · Raipur
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, letterSpacing: 6, lineHeight: 1 }}>
            VIRSA COUTURE
          </div>
          <div style={{ fontSize: 32, color: "#D6BD98" }}>
            Heirloom craft, worn today.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 3,
            color: "#FFFFFF",
            opacity: 0.72,
          }}
        >
          <span>Vishal Nagar, Raipur</span>
          <span>Chhattisgarh, India</span>
        </div>
      </div>
    ),
    size,
  );
}
