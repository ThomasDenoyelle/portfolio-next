import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import { MailButton } from "@/components/contact/email_buttons";

export default function Footer() {
    return (
        <footer className="footer sm:footer-horizontal bg-base-300 text-neutral-content p-10">
            <aside>
                <p>
                    © {new Date().getFullYear()} Thomas Denoyelle
                    <br/>
                    Tous droits réservés.
                </p>
            </aside>
            <nav aria-label="Réseaux sociaux">
                <p className="footer-title">Social</p>
                <div className="grid grid-flow-col gap-4">
                    <MailButton className="text-lg" />
                    <a href="https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" target="_blank" rel="noopener noreferrer" aria-label="Mon profil LinkedIn">
                        <FontAwesomeIcon icon={faLinkedin} size="lg" />
                    </a>
                    <a href="https://github.com/ThomasDenoyelle" target="_blank" rel="noopener noreferrer" aria-label="Mon profil GitHub">
                        <FontAwesomeIcon icon={faGithub} size="lg" />
                    </a>
                </div>
            </nav>
        </footer>
    )
}