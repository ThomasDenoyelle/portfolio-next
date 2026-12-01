import StackCard from "@/components/stack/stack_card";
import SectionTitle from "@/components/ui/SectionTitle";
import {
    faBootstrap, faCss3,
    faDocker,
    faGithub, faGitlab, faHtml5, faJs,
    faLinux, faNodeJs,
    faPhp, faReact, faSlack, faSymfony,
    faTailwindCss,
    faTypescript
} from "@fortawesome/free-brands-svg-icons";
import { faCode, faCube, faDatabase, faFire, faTerminal } from "@fortawesome/free-solid-svg-icons";

export default function Stack() {
    return(
        <section className="flex flex-col justify-center w-full px-10 py-5 pt-12 pb-14 scroll-mt-16 overflow-x-clip" id={"stack"} aria-labelledby="stack-title">
            <SectionTitle id="stack-title" className="pb-5">Stack technique</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 py-6 gap-5 pt-16">
                <div className="card bg-base-100/70 shadow-2xl flex grow ps-5 rounded-md py-5 pb-10">
                    <h3 className="text-2xl font-bold pt-2">
                        Front-End
                    </h3>
                    <div className="flex flex-wrap gap-2 py-3">
                        <StackCard faIcon={faHtml5} delay={100}>Html</StackCard>
                        <StackCard faIcon={faCss3} delay={200}>Css</StackCard>
                        <StackCard faIcon={faJs} delay={300}>Javascript</StackCard>
                        <StackCard faIcon={faTypescript} delay={400}>Typescript</StackCard>
                        <StackCard faIcon={faReact} delay={500}>React / Next.js</StackCard>
                        <StackCard faIcon={faBootstrap} delay={600}>Bootstrap</StackCard>
                        <StackCard faIcon={faTailwindCss} delay={700}>Tailwind</StackCard>
                    </div>
                </div>
                <div className="card bg-base-100/70 shadow-2xl flex grow ps-5 rounded-md py-5 pb-10">
                    <h3 className="text-2xl font-bold pt-2">
                        Back-End
                    </h3>
                    <div className="flex flex-wrap gap-2 py-3">
                        <StackCard faIcon={faPhp} delay={100}>PHP</StackCard>
                        <StackCard faIcon={faSymfony} delay={300}>Symfony</StackCard>
                        <StackCard faIcon={faNodeJs} delay={500}>NodeJs</StackCard>
                        <StackCard faIcon={faFire} delay={700}>Hono</StackCard>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 py-6 gap-5">
                <div className="card bg-base-100/70 shadow-2xl flex grow ps-5 rounded-md py-5 pb-10">
                    <h3 className="text-2xl font-bold pt-2">
                        Outils
                    </h3>
                    <div className="flex flex-wrap gap-2 py-3">
                        <StackCard faIcon={faDocker} delay={100}>Docker</StackCard>
                        <StackCard faIcon={faGithub} delay={200}>Github</StackCard>
                        <StackCard faIcon={faGitlab} delay={300}>GitLab</StackCard>
                        <StackCard faIcon={faLinux} delay={400}>Linux</StackCard>
                        <StackCard faIcon={faCode} delay={500}>VsCode</StackCard>
                        <StackCard faIcon={faTerminal} delay={600}>PhpStorm</StackCard>
                        <StackCard faIcon={faSlack} delay={700}>Slack</StackCard>
                    </div>
                </div>
                <div className="card bg-base-100/70 shadow-2xl flex grow ps-5 rounded-md py-5 pb-10">
                    <h3 className="text-2xl font-bold pt-2">
                        Base de données
                    </h3>
                    <div className="flex flex-wrap gap-2 py-3">
                        <StackCard faIcon={faDatabase} delay={200}>MySQL / PostgreSQL</StackCard>
                        <StackCard faIcon={faCube} delay={600}>Doctrine</StackCard>
                    </div>
                </div>
            </div>
        </section>
    )
}