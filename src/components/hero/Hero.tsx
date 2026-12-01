import Image from "next/image"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub} from "@fortawesome/free-brands-svg-icons";
import {faFileAlt, faLocationDot} from "@fortawesome/free-solid-svg-icons";

/**
 * Page de présentation de mon portfolio
 */
export default function Hero(){
    return (
        <section className="hero min-h-screen scroll-mt-24" id="presentation" aria-labelledby="presentation-title">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <Image
                    src="/profil/hero.webp"
                    width={500}
                    height={500}
                    preload
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 192px"
                    alt="Photo de Thomas Denoyelle"
                    className="w-48 sm:w-64 lg:w-80 xl:max-w-sm h-auto rounded-lg"
                />
                <div className="px-2 sm:px-10">
                    <h1 id="presentation-title" className="text-5xl max-sm:text-4xl text-center font-poppins font-black">Thomas Denoyelle</h1>
                    <p className="pt-10 font-nunito text-xl">
                        J’ai 20 ans et je suis passionné par le développement web. Je poursuis actuellement ma 3ème année de BUT Informatique à l’IUT de Reims.
                    </p>
                    <p className="pt-6 font-nunito text-xl">
                        En dehors de l’informatique, je passe une partie de mon temps à faire du sport comme de la course à pied, du vélo et plein d’autres choses encore ...
                    </p>
                    <div className="pt-10 font-nunito">
                        <ul className="flex flex-wrap justify-around text-center">
                            <li className="p-2">
                                <a href="https://github.com/ThomasDenoyelle" target="_blank" rel="noopener noreferrer" className="badge badge-lg badge-soft badge-info text-primary hover:scale-95 transition-transform duration-300">
                                    <FontAwesomeIcon icon={faGithub} />
                                    Github
                                </a>
                            </li>
                            <li className="p-2">
                                <a href="/profil/CV_Denoyelle_Thomas.pdf" download className="badge badge-lg badge-soft badge-info text-primary hover:scale-95 transition-transform duration-300">
                                    <FontAwesomeIcon icon={faFileAlt} />
                                    Mon CV
                                </a>
                            </li>
                            <li className="p-2">
                                <a href="https://www.google.com/maps/place/02200+Soissons" target="_blank" rel="noopener noreferrer" className="badge badge-lg badge-soft badge-info text-primary hover:scale-95 transition-transform duration-300">
                                    <FontAwesomeIcon icon={faLocationDot} />
                                    Soissons
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}