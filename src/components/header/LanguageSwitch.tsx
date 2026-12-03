import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faChevronDown, faLanguage } from "@fortawesome/free-solid-svg-icons";
import LanguageMenu from "@/components/header/language_menu";
import { locales, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

type LanguageSwitchProps = {
    locale: Locale;
    path: string;
}

export default function LanguageSwitch({ locale, path }: LanguageSwitchProps) {
    const current = getDictionary(locale).language
    const options = locales.map((l) => ({ locale: l, ...getDictionary(l).language }))

    return (
        <LanguageMenu>
            <summary className="btn btn-ghost max-md:btn-sm gap-1.5 px-2 sm:px-3 font-poppins list-none [&::-webkit-details-marker]:hidden">
                <FontAwesomeIcon icon={faLanguage} aria-hidden="true" className="text-lg" />
                <span aria-hidden="true">{current.short}</span>
                <span aria-hidden="true" className="text-[0.625rem] opacity-70 max-sm:hidden"><FontAwesomeIcon icon={faChevronDown} /></span>
                <span className="sr-only">{current.choose} ({current.name})</span>
            </summary>
            <ul className="menu dropdown-content z-50 mt-2 w-40 rounded-box border border-line bg-base-100 p-2 shadow-xl">
                {options.map((option) => {
                    const active = option.locale === locale
                    return (
                        <li key={option.locale}>
                            <a
                                href={localizedPath(option.locale, path)}
                                hrefLang={option.locale}
                                lang={option.locale}
                                aria-current={active ? "page" : undefined}
                                className={`justify-between ${active ? "menu-active" : ""}`}
                            >
                                <span>{option.name}</span>
                                {active
                                    ? <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                                    : <span aria-hidden="true" className="font-poppins text-xs opacity-60">{option.short}</span>}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </LanguageMenu>
    )
}
