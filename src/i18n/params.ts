import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/config";

export type LangParams = Promise<{ lang: string }>

export async function getLocale(params: LangParams): Promise<Locale> {
    const { lang } = await params
    if (!hasLocale(lang)) notFound()
    return lang
}
