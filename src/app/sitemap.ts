import type { MetadataRoute } from "next";
import { locales, localizedPath } from "@/i18n/config";

const siteUrl = "https://thomasdenoyelle.dev"

const pages = [
    { path: "/", priority: 1 },
    { path: "/cv", priority: 0.8 },
]

export default function sitemap(): MetadataRoute.Sitemap {
    return pages.flatMap(({ path, priority }) => {
        const languages = Object.fromEntries(
            locales.map((locale) => [locale, `${siteUrl}${localizedPath(locale, path)}`])
        )

        return locales.map((locale) => ({
            url: `${siteUrl}${localizedPath(locale, path)}`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority,
            alternates: { languages },
        }))
    })
}
