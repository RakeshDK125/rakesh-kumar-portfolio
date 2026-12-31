import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rakesh Kumar K — AI, Data Science & Engineering Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080D18",
          padding: "64px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          border: "2px solid #253043",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#172033",
                border: "1px solid #253043",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#60A5FA",
              }}
            >
              RK
            </div>
            <div
              style={{
                fontSize: "18px",
                color: "#22D3EE",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Midnight Intelligence
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#94A3B8",
            }}
          >
            VIT, Vellore
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Rakesh Kumar K
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 500,
              color: "#60A5FA",
            }}
          >
            Engineering Intelligence. Transforming Data into Impact.
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94A3B8",
              marginTop: "6px",
            }}
          >
            AI & Machine Learning | Data Science | Generative AI | Data Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #253043",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <span>Integrated M.Tech Data Science</span>
          <span>github.com/RakeshDK125</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
