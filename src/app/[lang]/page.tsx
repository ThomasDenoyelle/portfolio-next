import Header from "@/components/header/Header"
import Hero from "@/components/hero/Hero";
import Career from "@/components/career/career";
import Projects from "@/components/projects/projects";
import Stack from "@/components/stack/stack";
import Footer from "@/components/footer/footer";
import Contact from "@/components/contact/contact";
import Passions from "@/components/passions/passions";
import { getDictionary } from "@/i18n/get_dictionary";
import { getLocale, type LangParams } from "@/i18n/params";

export default async function Home({ params }: { params: LangParams }) {
  const locale = await getLocale(params)
  const dict = getDictionary(locale)

  return (
      <>
          <Header locale={locale} />
          <main className="flex flex-col">
              <Hero locale={locale} />
              <Career locale={locale} />
              <Projects locale={locale} labels={dict.projects} />
              <Stack locale={locale} />
              <Passions locale={locale} />
              <Contact locale={locale} />
          </main>
          <Footer locale={locale} />
      </>
  );
}
