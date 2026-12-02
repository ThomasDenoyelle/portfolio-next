import Header from "@/components/header/Header"
import Hero from "@/components/hero/Hero";
import Career from "@/components/career/career";
import Projects from "@/components/projects/projects";
import Stack from "@/components/stack/stack";
import Footer from "@/components/footer/footer";
import Contact from "@/components/contact/contact";
import Passions from "@/components/passions/passions";

export default function Home() {
  return (
      <>
          <Header/>
          <main className="flex flex-col">
              <Hero/>
              <Career/>
              <Projects/>
              <Stack/>
              <Passions/>
              <Contact/>
          </main>
          <Footer/>
      </>
  );
}
