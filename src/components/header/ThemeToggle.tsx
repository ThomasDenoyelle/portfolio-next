"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import type { Dictionary } from "@/i18n/get_dictionary";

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

type ThemeToggleProps = {
    labels: Dictionary["theme"];
}

export default function ThemeToggle({ labels }: ThemeToggleProps) {
    return (
        <button type="button" onClick={toggleTheme} className="btn btn-ghost btn-circle max-md:btn-sm text-xl">
            <span aria-hidden="true" className="dark:hidden">
                <FontAwesomeIcon icon={faMoon} />
            </span>
            <span aria-hidden="true" className="hidden dark:inline">
                <FontAwesomeIcon icon={faSun} />
            </span>
            <span className="sr-only dark:hidden">{labels.toDark}</span>
            <span className="sr-only hidden dark:inline">{labels.toLight}</span>
        </button>
    )
}
