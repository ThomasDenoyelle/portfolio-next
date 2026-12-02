"use client"

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import type { CvItem } from "@/data/cv";
import CvDetailsModal from "@/components/cv/cv_details_modal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";


type CvModalContextValue = {
    open: (item: CvItem) => void;
}

const CvModalContext = createContext<CvModalContextValue | null>(null)

export function useCvModal(): CvModalContextValue {
    const context = useContext(CvModalContext)
    if (!context) throw new Error("useCvModal doit être utilisé dans <CvModalProvider>.")
    return context
}

type CvModalProviderProps = {
    locale: Locale;
    labels: Pick<Dictionary["cv"], "close" | "keywords">;
    children: ReactNode;
}

export default function CvModalProvider({ locale, labels, children }: CvModalProviderProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const [selected, setSelected] = useState<CvItem | null>(null)

    const open = useCallback((item: CvItem) => {
        setSelected(item)
        dialogRef.current?.showModal()
    }, [])

    return (
        <CvModalContext value={{ open }}>
            {children}
            <CvDetailsModal ref={dialogRef} item={selected} locale={locale} labels={labels} />
        </CvModalContext>
    )
}
