import CvHeading from "@/components/cv/cv_heading";
import CvEntry from "@/components/cv/cv_entry";
import { cvExperiences, cvFormations, cvPresentation, cvRealisations } from "@/data/cv";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

type CvMainProps = {
    locale: Locale;
    labels: Dictionary["cv"];
    className?: string;
}

export default function CvMain({ locale, labels, className = "" }: CvMainProps) {
    return (
        <div className={`flex flex-col gap-7 px-6 py-8 sm:px-8 print:gap-4 print:py-5 ${className}`}>
            <section aria-labelledby="cv-presentation" className="flex flex-col gap-3">
                <CvHeading id="cv-presentation" variant="main">{labels.presentation}</CvHeading>
                <p className="text-center leading-relaxed print:leading-snug">{cvPresentation[locale]}</p>
            </section>

            <section aria-labelledby="cv-realisations" className="flex flex-col gap-4">
                <CvHeading id="cv-realisations" variant="main">{labels.realisations}</CvHeading>
                <ul className="flex flex-col gap-4 print:gap-2.5">
                    {cvRealisations.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="project" locale={locale} /></li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cv-experiences" className="flex flex-col gap-4">
                <CvHeading id="cv-experiences" variant="main">{labels.experiences}</CvHeading>
                <ul className="flex flex-col gap-4 print:gap-2.5">
                    {cvExperiences.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="experience" locale={locale} /></li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cv-formation" className="flex flex-col gap-3">
                <CvHeading id="cv-formation" variant="main">{labels.education}</CvHeading>
                <ul className="flex flex-col gap-1">
                    {cvFormations.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="inline" locale={locale} /></li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
