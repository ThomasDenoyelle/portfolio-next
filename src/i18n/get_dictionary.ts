import type { Locale } from "@/i18n/config";
import { fr, type Dictionary } from "@/i18n/dictionaries/fr";
import { en } from "@/i18n/dictionaries/en";
import { ja } from "@/i18n/dictionaries/ja";

export type { Dictionary }

const dictionaries: Record<Locale, Dictionary> = { fr, en, ja }

export function getDictionary(locale: Locale): Dictionary {
    return dictionaries[locale]
}
