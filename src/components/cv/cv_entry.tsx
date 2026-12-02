import type { CvItem } from "@/data/cv";
import CvTrigger from "@/components/cv/cv_trigger";
import type { Locale } from "@/i18n/config";


type CvEntryProps = {
    item: CvItem;
    layout: "project" | "experience" | "inline";
    locale: Locale;
}

export default function CvEntry({ item, layout, locale }: CvEntryProps) {
    const period = item.period && (
        <p className="shrink-0 whitespace-nowrap italic text-black/70">{item.period}</p>
    )

    if (layout === "inline") {
        return (
            <div className="relative flex justify-between gap-4">
                <h3 className="min-w-0">
                    <CvTrigger item={item} tone="paper">
                        <span className="font-bold">{item.label[locale]}</span> - {item.subtitle?.[locale]}
                    </CvTrigger>
                </h3>
                {period}
            </div>
        )
    }

    const isProject = layout === "project"

    return (
        <div className="relative flex flex-col gap-1">
            <div className="flex justify-between gap-4">
                <h3 className="min-w-0 text-lg font-bold leading-tight">
                    <CvTrigger item={item} tone="paper">
                        {item.label[locale]}
                        {isProject && item.subtitle && <> - {item.subtitle[locale]}</>}
                    </CvTrigger>
                </h3>
                {!isProject && period}
            </div>
            {!isProject && item.subtitle && <p>{item.subtitle[locale]}</p>}
            {item.description && <p className="text-sm leading-relaxed print:leading-snug">{item.description[locale]}</p>}
        </div>
    )
}
