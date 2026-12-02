"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

const DARK = "portfolio"
const LIGHT = "portfolio-light"

function toggleTheme() {
    const root = document.documentElement
    const current = root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? DARK : LIGHT)
    const next = current === DARK ? LIGHT : DARK
    root.dataset.theme = next
    try {
        localStorage.setItem("theme", next)
    } catch {}
}

export default function ThemeToggle() {
    return (
        <button type="button" onClick={toggleTheme} className="btn btn-ghost btn-circle max-md:btn-sm text-xl">
            <span aria-hidden="true" className="dark:hidden">
                <FontAwesomeIcon icon={faMoon} />
            </span>
            <span aria-hidden="true" className="hidden dark:inline">
                <FontAwesomeIcon icon={faSun} />
            </span>
            <span className="sr-only dark:hidden">Passer au thème sombre</span>
            <span className="sr-only hidden dark:inline">Passer au thème clair</span>
        </button>
    )
}
