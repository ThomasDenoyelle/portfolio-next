import Image from "next/image"
import Link from "next/link"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import {faEnvelope, faFileLines, faLocationDot} from "@fortawesome/free-solid-svg-icons";
import { localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Hero({ locale }: { locale: Locale }){
    const { hero } = getDictionary(locale)
    const { internship } = hero

    return (
        <section className="hero min-h-screen scroll-mt-24" id="presentation" aria-labelledby="presentation-title">
            <div className="hero-content flex-col lg:flex-row-reverse lg:gap-16">
                <Image
                    src="/profil/hero.webp"
                    width={500}
                    height={500}
                    preload
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 192px"
                    alt={hero.photoAlt}
                    className="w-48 sm:w-64 lg:w-80 xl:max-w-sm h-auto rounded-lg"
                />
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left px-2 sm:px-10 lg:px-0 max-w-2xl">
                    <h1 id="presentation-title" className="text-5xl max-sm:text-4xl font-poppins font-black">Thomas Denoyelle</h1>
                    <p className="pt-10 text-xl">
                        {hero.intro}
                    </p>

                    <p className="mt-10 inline-flex items-center gap-3 rounded-box border border-success/40 bg-success/10 px-4 py-2 text-lg text-left">
                        <span aria-hidden="true" className="status status-success status-lg animate-pulse motion-reduce:animate-none"></span>
                        <span>
                            {internship.before}<strong>{internship.duration}</strong>{internship.middle}<strong>{internship.period}</strong>{internship.after}
                        </span>
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-6">
                        <Link href={localizedPath(locale, "/cv")} className="btn btn-primary btn-lg">
                            <FontAwesomeIcon icon={faFileLines} />
                            {hero.seeCv}
                        </Link>
                        <a href="#contact" className="btn btn-outline btn-primary btn-lg">
                            <FontAwesomeIcon icon={faEnvelope} />
                            {hero.contactMe}
                        </a>
                    </div>

                    <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-8 text-base-content/80">
                        <li>
                            <a href="https://github.com/ThomasDenoyelle" target="_blank" rel="noopener noreferrer" aria-label={hero.github} className="text-2xl hover:text-base-content transition-colors">
                                <FontAwesomeIcon icon={faGithub} />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" target="_blank" rel="noopener noreferrer" aria-label={hero.linkedin} className="text-2xl hover:text-base-content transition-colors">
                                <FontAwesomeIcon icon={faLinkedin} />
                            </a>
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                            {hero.location}
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}
