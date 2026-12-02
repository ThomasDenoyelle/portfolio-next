"use client"

import type { ReactNode } from "react";
import type { CvItem } from "@/data/cv";
import { useCvModal } from "@/components/cv/cv_modal_provider";

type CvTriggerProps = {
    item: CvItem;
    tone: "paper" | "side";
    children: ReactNode;
}

const tones = {
    paper: "hover:after:bg-cv-dark/8 focus-visible:after:outline-cv-dark",
    side: "hover:after:bg-white/15 focus-visible:after:outline-cv-light",
} as const

export default function CvTrigger({ item, tone, children }: CvTriggerProps) {
    const { open } = useCvModal()

    if (!item.details) return <>{children}</>

    return (
        <button
            type="button"
            onClick={() => open(item)}
            aria-haspopup="dialog"
            className={`cursor-pointer text-left [text-transform:inherit] outline-none after:absolute after:-inset-x-2 after:-inset-y-1 after:rounded-sm after:transition-colors focus-visible:after:outline-2 ${tones[tone]}`}
        >
            {children}
        </button>
    )
}
