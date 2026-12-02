import {faContactCard, faCubes, faDiagramProject, faHeart, faRoute} from "@fortawesome/free-solid-svg-icons"
import NavLinkIcon from "@/components/header/NavLinkIcon";
import NavLink from "@/components/header/NavLink";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/header/ThemeToggle";

/**
 * Header du portfolio
 */
export default function Header() {
    return (
        <header className="navbar bg-secondary/85 backdrop-blur-md z-50 shadow-xl md:px-12 sticky top-0">
            <div className="navbar-start w-auto flex-none">
                <a href="#presentation" aria-label="Thomas Denoyelle, retour en haut de page" className="text-base-content hover:opacity-80 transition-opacity">
                    <Logo className="h-4 w-auto" />
                </a>
            </div>
            <nav aria-label="Navigation principale" className="navbar-end flex-1">
                <ul className="menu menu-horizontal flex flex-nowrap md:hidden max-sm:px-0 max-sm:[&>li>*]:px-2.5">
                    <NavLinkIcon href={"#parcours"} tooltip={"Parcours"} faIcon={faRoute} />
                    <NavLinkIcon href={"#projets"} tooltip={"Projets"} faIcon={faDiagramProject} />
                    <NavLinkIcon href={"#stack"} tooltip={"Stack technique"} faIcon={faCubes} />
                    <NavLinkIcon href={"#passions"} tooltip={"Passions"} faIcon={faHeart} />
                    <NavLinkIcon href={"#contact"} tooltip={"Contact"} faIcon={faContactCard} />
                </ul>
                <ul className="menu menu-horizontal hidden md:flex">
                    <NavLink href={"#parcours"}>Parcours</NavLink>
                    <NavLink href={"#projets"}>Projets</NavLink>
                    <NavLink href={"#stack"}>Stack</NavLink>
                    <NavLink href={"#passions"}>Passions</NavLink>
                    <NavLink href={"#contact"}>Contact</NavLink>
                </ul>
            </nav>
            <div className="navbar-end w-auto flex-none">
                <ThemeToggle />
            </div>
        </header>
    )
}