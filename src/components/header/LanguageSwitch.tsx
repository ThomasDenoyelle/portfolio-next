import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLanguage } from "@fortawesome/free-solid-svg-icons";
import { localizedPath, otherLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

type LanguageSwitchProps = {
    locale: Locale;
    path: string;
}

export default function LanguageSwitch({ locale, path }: LanguageSwitchProps) {
    const target = otherLocale(locale)
    const { language } = getDictionary(target)

    return (
        <a
            href={localizedPath(target, path)}
            hrefLang={target}
            lang={target}
            className="btn btn-ghost max-md:btn-sm gap-1.5 px-2 sm:px-3 font-poppins"
        >
            <FontAwesomeIcon icon={faLanguage} aria-hidden="true" className="text-lg" />
            {language.short}
            <span className="sr-only"> - {language.name}</span>
        </a>
    )
}
