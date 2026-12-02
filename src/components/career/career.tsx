import SectionTitle from "@/components/ui/SectionTitle";
import { careerSteps } from "@/data/career";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Career({ locale }: { locale: Locale }){
    const { career } = getDictionary(locale)

    return (
        <section id="parcours" aria-labelledby="parcours-title" className="scroll-mt-24">
        <SectionTitle id="parcours-title" className="px-10 max-sm:py-10">{career.title}</SectionTitle>
        <div className="min-h-[70vh] max-md:min-h-[85vh] justify-center flex flex-col items-center overflow-hidden px-2 pb-20">
            <ul className="timeline timeline-vertical lg:timeline-horizontal w-full">
                {careerSteps.map((step, index) => {
                    const boxOnStart = index % 2 === 0
                    const isFirst = index === 0
                    const isLast = index === careerSteps.length - 1

                    return (
                        <li key={step.id} className="flex-1">
                            {!isFirst && <hr className="bg-line-strong"/>}
                            <div className={`${boxOnStart ? "timeline-end" : "timeline-start"} text-xl`}>{step.period}</div>
                            <div className="timeline-middle">
                                <div aria-hidden="true" className="status status-primary status-xl"></div>
                            </div>
                            <div className={`${boxOnStart ? "timeline-start" : "timeline-end"} timeline-box border-line text-center max-w-xs`}>
                                <h3 className="sm:text-xl text-lg font-poppins font-bold py-2">{step.title[locale]}</h3>
                                <p className="text-base py-1">{step.place}</p>
                                {step.description && (
                                    <p className="text-sm text-base-content/70 pt-1 pb-2">{step.description[locale]}</p>
                                )}
                            </div>
                            {!isLast && <hr className="bg-line-strong"/>}
                        </li>
                    )
                })}
            </ul>
        </div>
        </section>
    )
}
