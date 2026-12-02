import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faGlobe, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import CvHeading from "@/components/cv/cv_heading";
import CvTrigger from "@/components/cv/cv_trigger";
import { cvContact, cvInterests, cvLanguages, cvLocation, cvStack } from "@/data/cv";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

type CvSidebarProps = {
    locale: Locale;
    labels: Dictionary["cv"];
    className?: string;
}

const contactIcons: readonly IconDefinition[] = [faEnvelope, faGlobe, faGithub, faLinkedin]

export default function CvSidebar({ locale, labels, className = "" }: CvSidebarProps) {
    return (
        <aside aria-label={labels.asideLabel} className={`flex flex-col gap-7 bg-cv-side px-6 py-8 text-cv-light print:gap-4 print:py-5 ${className}`}>
            <section aria-labelledby="cv-contact" className="flex flex-col gap-3">
                <CvHeading id="cv-contact" variant="side">{labels.contact}</CvHeading>
                <ul className="flex flex-col gap-2 print:text-sm">
                    {cvContact.map((link, index) => {
                        const external = link.href.startsWith("http")
                        const printed = link.href.replace(/^(mailto:|https?:\/\/(www\.)?)/, "")
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                                    className="inline-flex items-center gap-3 [overflow-wrap:anywhere] underline-offset-4 hover:underline"
                                >
                                    <FontAwesomeIcon icon={contactIcons[index] ?? faGlobe} className="w-5 shrink-0" />
                                    <span className="print:hidden">{link.label[locale]}</span>
                                    <span className="hidden print:inline">{printed}</span>
                                </a>
                            </li>
                        )
                    })}
                    <li className="inline-flex items-center gap-3">
                        <FontAwesomeIcon icon={faLocationDot} className="w-5 shrink-0" />
                        {cvLocation[locale]}
                    </li>
                </ul>
            </section>

            <section aria-labelledby="cv-langues" className="flex flex-col gap-3">
                <CvHeading id="cv-langues" variant="side">{labels.languages}</CvHeading>
                <ul className="flex flex-col gap-1 text-lg font-bold tracking-wide">
                    {cvLanguages.map((item) => (
                        <li key={item.id} className="relative">
                            <CvTrigger item={item} tone="side">{item.label[locale]} - {item.subtitle?.[locale]}</CvTrigger>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cv-stack" className="flex flex-col gap-4">
                <CvHeading id="cv-stack" variant="side">{labels.stack}</CvHeading>
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                    {cvStack.map((group) => (
                        <div key={group.title.fr} className="flex flex-col items-center gap-1 last:odd:col-span-2">
                            <h3 className="font-(family-name:--font-cv-heading) text-lg font-bold uppercase">{group.title[locale]}</h3>
                            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-center text-xs uppercase sm:text-sm lg:text-xs">
                                {group.items.map((item) => (
                                    <li key={item.id} className="relative whitespace-nowrap">
                                        <CvTrigger item={item} tone="side">{item.label[locale].replaceAll(" / ", "/")}</CvTrigger>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section aria-labelledby="cv-interets" className="flex flex-col gap-3">
                <CvHeading id="cv-interets" variant="side">{labels.interests}</CvHeading>
                <ul className="grid grid-cols-2 gap-1 text-center text-sm uppercase">
                    {cvInterests.map((item) => (
                        <li key={item.id} className="relative">
                            <CvTrigger item={item} tone="side">{item.label[locale]}</CvTrigger>
                        </li>
                    ))}
                </ul>
            </section>
        </aside>
    )
}
