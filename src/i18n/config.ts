export const locales = ["fr", "en"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "fr"

export function hasLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value)
}


export type Localized<T = string> = Record<Locale, T>

export function same<T>(value: T): Localized<T> {
    return { fr: value, en: value }
}

export function localizedPath(locale: Locale, path: string = "/"): string {
    if (locale === defaultLocale) return path
    return path === "/" ? `/${locale}` : `/${locale}${path}`
}

export function otherLocale(locale: Locale): Locale {
    return locale === "fr" ? "en" : "fr"
}

export const regionalLocales: Record<Locale, string> = {
    fr: "fr_FR",
    en: "en_US",
}

export const dateLocales: Record<Locale, string> = {
    fr: "fr-FR",
    en: "en-GB",
}
