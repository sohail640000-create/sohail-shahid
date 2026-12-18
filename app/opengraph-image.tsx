import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = portfolio.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "76px",
          backgroundColor: "#f7f8fa",
          color: "#132035",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", width: "760px", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              color: "#2056d8",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            <span>INDUSTRIAL ENGINEERING</span>
            <span style={{ color: "#586579" }}>/</span>
            <span style={{ color: "#586579" }}>APPAREL</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "44px",
              fontSize: "82px",
              fontWeight: 700,
              letterSpacing: "-5px",
              lineHeight: 1,
            }}
          >
            {portfolio.identity.name}
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "730px",
              marginTop: "25px",
              color: "#2056d8",
              fontSize: "39px",
              fontWeight: 600,
              letterSpacing: "-1px",
              lineHeight: 1.15,
            }}
          >
            {portfolio.identity.role}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "35px",
              color: "#586579",
              fontSize: "22px",
            }}
          >
            {portfolio.identity.location}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "175px",
            height: "175px",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #2056d8",
            borderRadius: "100%",
            color: "#2056d8",
            fontSize: "72px",
            fontWeight: 700,
            letterSpacing: "-8px",
          }}
        >
          {portfolio.identity.initials}
        </div>
        <div
          style={{
            position: "absolute",
            right: "76px",
            bottom: "45px",
            left: "76px",
            height: "1px",
            backgroundColor: "#dce1e8",
          }}
        />
      </div>
    ),
    size,
  );
}
