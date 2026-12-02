import CvHeading from "@/components/cv/cv_heading";
import CvEntry from "@/components/cv/cv_entry";
import { cvExperiences, cvFormations, cvPresentation, cvRealisations } from "@/data/cv";

export default function CvMain({ className = "" }: { className?: string }) {
    return (
        <div className={`flex flex-col gap-7 px-6 py-8 sm:px-8 print:gap-4 print:py-5 ${className}`}>
            <section aria-labelledby="cv-presentation" className="flex flex-col gap-3">
                <CvHeading id="cv-presentation" variant="main">Présentation</CvHeading>
                <p className="text-center leading-relaxed print:leading-snug">{cvPresentation}</p>
            </section>

            <section aria-labelledby="cv-realisations" className="flex flex-col gap-4">
                <CvHeading id="cv-realisations" variant="main">Réalisations développement</CvHeading>
                <ul className="flex flex-col gap-4 print:gap-2.5">
                    {cvRealisations.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="project" /></li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cv-experiences" className="flex flex-col gap-4">
                <CvHeading id="cv-experiences" variant="main">Expérience professionnelle</CvHeading>
                <ul className="flex flex-col gap-4 print:gap-2.5">
                    {cvExperiences.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="experience" /></li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cv-formation" className="flex flex-col gap-3">
                <CvHeading id="cv-formation" variant="main">Formation</CvHeading>
                <ul className="flex flex-col gap-1">
                    {cvFormations.map((item) => (
                        <li key={item.id}><CvEntry item={item} layout="inline" /></li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
