import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import SectionTitle from "@/components/ui/SectionTitle";
import { CopyEmailButton, MailButton } from "@/components/contact/email_buttons";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Contact({ locale }: { locale: Locale }) {
    const { contact } = getDictionary(locale)

    return (
        <section className="flex flex-col justify-center w-full px-10 py-5 pt-12 pb-20 scroll-mt-24" id={"contact"} aria-labelledby="contact-title">
            <SectionTitle id="contact-title" className="pb-5">{contact.title}</SectionTitle>

            <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-6 pt-10">
                <p className="text-2xl font-semibold">
                    {contact.question}
                </p>
                <p className="text-base text-base-content/70">
                    {contact.text}
                </p>

                <div className="grid grid-flow-col gap-4">
                    <MailButton className="text-4xl" label={contact.sendEmail} />
                    <a href="https://www.linkedin.com/in/thomas-denoyelle-2198a42b9/" target="_blank" rel="noopener noreferrer" aria-label={contact.linkedin}>
                        <FontAwesomeIcon icon={faLinkedin} className="text-4xl" />
                    </a>
                    <a href="https://github.com/ThomasDenoyelle" target="_blank" rel="noopener noreferrer" aria-label={contact.github}>
                        <FontAwesomeIcon icon={faGithub} className="text-4xl" />
                    </a>
                </div>
                <CopyEmailButton labels={contact} />
            </div>
        </section>
    )
}