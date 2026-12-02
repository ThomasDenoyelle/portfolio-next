import NotFoundContent from "@/components/not_found/not_found_content";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get_dictionary";

export default function NotFound() {
    const texts = Object.fromEntries(
        locales.map((locale) => {
            const dict = getDictionary(locale)
            return [locale, { ...dict.notFound, pageTitle: dict.meta.notFoundTitle }]
        })
    ) as Record<Locale, Dictionary["notFound"] & { pageTitle: string }>

    return <NotFoundContent texts={texts} />
}
