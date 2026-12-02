import Image from "next/image"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import {faEnvelope, faFileArrowDown, faLocationDot} from "@fortawesome/free-solid-svg-icons";

/**
 * Page de présentation de mon portfolio
 */
export default function Hero(){
    return (
        <section className="hero min-h-screen scroll-mt-24" id="presentation" aria-labelledby="presentation-title">
            <div className="hero-content flex-col lg:flex-row-reverse lg:gap-16">
                <Image
                    src="/profil/hero.webp"
                    width={500}
                    height={500}
                    preload
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 192px"
                    alt="Photo de Thomas Denoyelle"
                    className="w-48 sm:w-64 lg:w-80 xl:max-w-sm h-auto rounded-lg"
                />
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left px-2 sm:px-10 lg:px-0 max-w-2xl">
                    <h1 id="presentation-title" className="text-5xl max-sm:text-4xl font-poppins font-black">Thomas Denoyelle</h1>
                    <p className="pt-10 text-xl">
                        Passionné par le développement web, je suis en 3ᵉ année de BUT Informatique à l’IUT de Reims.
                        J’aime concevoir des applications complètes, du back-end Symfony à l’interface.
                    </p>
                    <p className="pt-4 text-lg text-base-content/70">
                        En dehors du code : course à pied, vélo et plein d’autres sports.
                    </p>

                    <p className="mt-10 inline-flex items-center gap-3 rounded-box border border-success/40 bg-success/10 px-4 py-2 text-lg text-left">
                        <span aria-hidden="true" className="status status-success status-lg animate-pulse motion-reduce:animate-none"></span>
                        <span>
                            Je recherche un <strong>stage de 14 à 16 semaines</strong>, de <strong>janvier à avril 2027</strong>.
                        </span>
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-6">
                        <a href="/profil/CV_Denoyelle_Thomas.pdf" download className="btn btn-primary btn-lg">
                            <FontAwesomeIcon icon={faFileArrowDown} />
                            Télécharger mon CV
                        </a>
                        <a href="#contact" className="btn btn-outline btn-primary btn-lg">
                            <FontAwesomeIcon icon={faEnvelope} />
                            Me contacter
                        </a>
                    </div>

                    <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-8 text-base-content/80">
                        <li>
                            <a href="https://github.com/ThomasDenoyelle" target="_blank" rel="noopener noreferrer" aria-label="Mon profil GitHub" className="text-2xl hover:text-base-content transition-colors">
                                <FontAwesomeIcon icon={faGithub} />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" target="_blank" rel="noopener noreferrer" aria-label="Mon profil LinkedIn" className="text-2xl hover:text-base-content transition-colors">
                                <FontAwesomeIcon icon={faLinkedin} />
                            </a>
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                            Soissons, Hauts-de-France
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}
