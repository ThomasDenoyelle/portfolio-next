import type { CvItem } from "@/data/cv";
import CvTrigger from "@/components/cv/cv_trigger";

type CvEntryProps = {
    item: CvItem;
    layout: "project" | "experience" | "inline";
}

export default function CvEntry({ item, layout }: CvEntryProps) {
    const period = item.period && (
        <p className="shrink-0 whitespace-nowrap italic text-black/70">{item.period}</p>
    )

    if (layout === "inline") {
        return (
            <div className="relative flex justify-between gap-4">
                <h3 className="min-w-0">
                    <CvTrigger item={item} tone="paper">
                        <span className="font-bold">{item.label}</span> - {item.subtitle}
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
                        {item.label}
                        {isProject && item.subtitle && <> - {item.subtitle}</>}
                    </CvTrigger>
                </h3>
                {!isProject && period}
            </div>
            {!isProject && item.subtitle && <p>{item.subtitle}</p>}
            {item.description && <p className="text-sm leading-relaxed print:leading-snug">{item.description}</p>}
        </div>
    )
}
