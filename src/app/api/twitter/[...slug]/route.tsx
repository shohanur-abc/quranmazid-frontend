import { ImageResponse } from "next/og";

import { SITE_NAME } from "@/lib/seo";
import { getResolvedSlug, getRouteMeta } from "@/app/[...slug]/slug-metadata";

function getFallbackDescription() {
    return `Read Quran with clarity and speed on ${SITE_NAME}.`;
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ slug: string[] }> }
) {
    const { slug } = await params;
    const resolved = await getResolvedSlug(slug);
    const routeMeta = getRouteMeta(resolved);
    const title = routeMeta?.title ?? SITE_NAME;
    const description = routeMeta?.description ?? getFallbackDescription();

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: "80px",
                    background: "linear-gradient(135deg, #0f172a 0%, #0b1020 55%, #111827 100%)",
                    color: "#e2e8f0",
                }}
            >
                <div
                    style={{
                        fontSize: 60,
                        fontWeight: 700,
                        letterSpacing: -1,
                        marginBottom: 16,
                        lineHeight: 1.1,
                    }}
                >
                    {title}
                </div>
                <div
                    style={{
                        fontSize: 28,
                        fontWeight: 400,
                        opacity: 0.9,
                        maxWidth: 980,
                        lineHeight: 1.35,
                    }}
                >
                    {description}
                </div>
                <div
                    style={{
                        marginTop: 36,
                        fontSize: 24,
                        opacity: 0.7,
                        letterSpacing: 0.6,
                    }}
                >
                    {SITE_NAME}
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    );
}
