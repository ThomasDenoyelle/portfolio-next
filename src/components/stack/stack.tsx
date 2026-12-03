import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import StackCard from "@/components/stack/stack_card";
import SectionTitle from "@/components/ui/SectionTitle";
import { stackCategories, type StackItem } from "@/data/stack";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get_dictionary";

export default function Stack({ locale }: { locale: Locale }) {
    const { stack } = getDictionary(locale)

    const renderBadges = (items: readonly StackItem[], offset = 0) =>
        items.map((item, index) => (
            <StackCard key={item.name} faIcon={item.icon} delay={(offset + index + 1) * 60} learning={item.learning} learningLabel={stack.learningSr}>
                {item.name}
            </StackCard>
        ))

    return(
        <section className="flex flex-col justify-center w-full px-6 sm:px-10 pt-12 pb-14 scroll-mt-16 overflow-x-clip" id={"stack"} aria-labelledby="stack-title">
            <SectionTitle id="stack-title" className="pb-5">{stack.title}</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-5xl mx-auto pt-8">
                {stackCategories.map((category) => {
                    const mastered = category.items.filter((item) => !item.learning)
                    const learning = category.items.filter((item) => item.learning)

                    return (
                        <article key={category.title.fr} className="flex flex-col gap-4 rounded-box border border-line bg-base-100/70 p-5 shadow-lg">
                            <header className="flex items-center gap-3">
                                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-field bg-base-300/70 text-base-content/80">
                                    <FontAwesomeIcon icon={category.icon} />
                                </span>
                                <h3 className="text-xl font-bold">{category.title[locale]}</h3>
                                <span aria-hidden="true" className="ms-auto text-xs tabular-nums text-base-content/50">
                                    {category.items.length}
                                </span>
                            </header>

                            <div className="flex flex-wrap gap-2">
                                {renderBadges(mastered)}
                            </div>

                            {learning.length > 0 && (
                                <div className="mt-auto flex flex-col gap-2 border-t border-dashed border-line-strong/50 pt-3">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">{stack.learning}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {renderBadges(learning, mastered.length)}
                                    </div>
                                </div>
                            )}
                        </article>
                    )
                })}
            </div>
        </section>
    )
}
