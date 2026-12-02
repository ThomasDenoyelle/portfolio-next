import { ImageResponse } from "next/og";
import { hasLocale, defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export const alt = "Thomas Denoyelle - Web developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params
    const { meta } = getDictionary(hasLocale(lang) ? lang : defaultLocale)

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
                <div style={{ fontSize: 44, marginTop: 16 }}>{meta.ogSubtitle}</div>
                <div style={{ fontSize: 30, marginTop: 40, opacity: 0.7 }}>
                    Symfony · Next.js · TypeScript · Docker
                </div>
            </div>
        ),
        size
    );
}
