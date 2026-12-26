import { ImageResponse } from "next/og";

export const alt = "Ramazan Akhmet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        backgroundColor: "#f8f7f4",
        color: "#252522",
        padding: "100px",
      }}>
        <div style={{ display: "flex", fontSize: 66, letterSpacing: "-3px" }}>Ramazan Akhmet</div>
        <div style={{ display: "flex", fontSize: 28, color: "#6e6c65", marginTop: 24 }}>Personal website</div>
      </div>
    ),
    size,
  );
}
