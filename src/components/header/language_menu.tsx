"use client"

import { useEffect, useRef, type ReactNode } from "react";

type LanguageMenuProps = {
    className?: string;
    children: ReactNode;
}

export default function LanguageMenu({ className = "", children }: LanguageMenuProps) {
    const ref = useRef<HTMLDetailsElement>(null)

    useEffect(() => {
        const details = ref.current
        if (!details) return

        function onPointerDown(event: PointerEvent) {
            if (details && details.open && !details.contains(event.target as Node)) details.open = false
        }

        function onKeyDown(event: KeyboardEvent) {
            if (event.key !== "Escape" || !details?.open) return
            details.open = false
            details.querySelector("summary")?.focus()
        }

        document.addEventListener("pointerdown", onPointerDown)
        document.addEventListener("keydown", onKeyDown)
        return () => {
            document.removeEventListener("pointerdown", onPointerDown)
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [])

    return (
        <details ref={ref} className={`dropdown dropdown-end ${className}`}>
            {children}
        </details>
    )
}
