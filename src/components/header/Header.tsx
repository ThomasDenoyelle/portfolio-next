import {faContactCard, faCubes, faDiagramProject, faHeart, faRoute} from "@fortawesome/free-solid-svg-icons"
import NavLinkIcon from "@/components/header/NavLinkIcon";
import NavLink from "@/components/header/NavLink";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/header/ThemeToggle";
import LanguageSwitch from "@/components/header/LanguageSwitch";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Header({ locale }: { locale: Locale }) {
    const { header, theme } = getDictionary(locale)

    return (
        <header className="navbar bg-secondary/85 backdrop-blur-md z-50 shadow-xl md:px-12 sticky top-0">
            <div className="navbar-start w-auto flex-none">
                <a href="#presentation" aria-label={header.homeLabel} className="text-base-content hover:opacity-80 transition-opacity">
                    <Logo className="h-4 w-auto" />
                </a>
            </div>
            <nav aria-label={header.navLabel} className="navbar-end flex-1">
                <ul className="menu menu-horizontal flex flex-nowrap md:hidden max-sm:px-0 max-sm:[&>li>*]:px-2.5">
                    <NavLinkIcon href={"#parcours"} tooltip={header.career} faIcon={faRoute} />
                    <NavLinkIcon href={"#projets"} tooltip={header.projects} faIcon={faDiagramProject} />
                    <NavLinkIcon href={"#stack"} tooltip={header.stackLong} faIcon={faCubes} />
                    <NavLinkIcon href={"#passions"} tooltip={header.passions} faIcon={faHeart} />
                    <NavLinkIcon href={"#contact"} tooltip={header.contact} faIcon={faContactCard} />
                </ul>
                <ul className="menu menu-horizontal hidden md:flex">
                    <NavLink href={"#parcours"}>{header.career}</NavLink>
                    <NavLink href={"#projets"}>{header.projects}</NavLink>
                    <NavLink href={"#stack"}>{header.stack}</NavLink>
                    <NavLink href={"#passions"}>{header.passions}</NavLink>
                    <NavLink href={"#contact"}>{header.contact}</NavLink>
                </ul>
            </nav>
            <div className="navbar-end w-auto flex-none gap-1">
                <LanguageSwitch locale={locale} path="/" />
                <ThemeToggle labels={theme} />
            </div>
        </header>
    )
}
