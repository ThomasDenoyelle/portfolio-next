import { ImageResponse } from "next/og";

export const alt = "Thomas Denoyelle - Développeur web";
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
                    justifyContent: "center",
                    padding: "80px",
                    background: "#0e131f",
                    color: "#d9dee8",
                }}
            >
                <div style={{ fontSize: 40, opacity: 0.7, fontFamily: "monospace" }}>{"<td>"}</div>
                <div style={{ fontSize: 88, fontWeight: 900, marginTop: 24 }}>Thomas Denoyelle</div>
                <div style={{ fontSize: 44, marginTop: 16 }}>Développeur web · BUT Informatique</div>
                <div style={{ fontSize: 30, marginTop: 40, opacity: 0.7 }}>
                    Symfony · Next.js · TypeScript · Docker
                </div>
            </div>
        ),
        size
    );
}
