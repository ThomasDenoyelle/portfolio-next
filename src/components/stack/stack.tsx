import StackCard from "@/components/stack/stack_card";
import SectionTitle from "@/components/ui/SectionTitle";
import { stackCategories } from "@/data/stack";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Stack({ locale }: { locale: Locale }) {
    const { stack } = getDictionary(locale)

    return(
        <section className="flex flex-col justify-center w-full px-10 py-5 pt-12 pb-14 scroll-mt-16 overflow-x-clip" id={"stack"} aria-labelledby="stack-title">
            <SectionTitle id="stack-title" className="pb-5">{stack.title}</SectionTitle>
            <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm">
                <span className="badge badge-soft badge-info border-line-accent text-primary">{stack.mastered}</span>
                <span className="badge badge-outline border-dashed border-line-strong text-base-content/70">{stack.learning}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 pt-16 pb-6">
                {stackCategories.map((category) => (
                    <div key={category.title.fr} className="card bg-base-100/70 shadow-2xl flex grow ps-5 rounded-md py-5 pb-10">
                        <h3 className="text-2xl font-bold pt-2">
                            {category.title[locale]}
                        </h3>
                        <div className="flex flex-wrap gap-2 py-3">
                            {category.items.map((item, index) => (
                                <StackCard key={item.name} faIcon={item.icon} delay={(index + 1) * 100} learning={item.learning} learningLabel={stack.learningSr}>
                                    {item.name}
                                </StackCard>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
