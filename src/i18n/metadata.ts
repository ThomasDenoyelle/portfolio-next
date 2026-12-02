import type { Metadata } from "next";
import { localizedPath, locales, defaultLocale, regionalLocales, type Locale } from "@/i18n/config";

export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
    const languages: Record<string, string> = {}
    for (const l of locales) languages[l] = localizedPath(l, path)
    languages["x-default"] = localizedPath(defaultLocale, path)

    return {
        canonical: localizedPath(locale, path),
        languages,
    }
}

export function openGraphLocales(locale: Locale) {
    return {
        locale: regionalLocales[locale],
        alternateLocale: locales.filter((l) => l !== locale).map((l) => regionalLocales[l]),
    }
}
