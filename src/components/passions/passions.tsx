import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SectionTitle from "@/components/ui/SectionTitle";
import { mainPassion, passions } from "@/data/passions";
import { isCompleted, pace } from "@/components/passions/running_records";

export default function Passions() {
    const records = mainPassion.records.filter(isCompleted)

    return (
        <section id="passions" aria-labelledby="passions-title" className="flex flex-col w-full px-10 max-sm:px-4 pt-12 pb-14 scroll-mt-16">
            <SectionTitle id="passions-title" className="pb-5">Passions</SectionTitle>
            <p className="text-center text-lg text-base-content/70 pt-2">En dehors du code, je fais beaucoup de sport.</p>

            <div className="flex flex-col gap-5 pt-12 w-full max-w-5xl mx-auto">
                <article aria-labelledby="main-passion-title" className="card bg-base-100/70 shadow-2xl rounded-md border border-primary/30">
                    <div className="card-body gap-6 p-6 sm:p-8">
                        <div className="flex flex-wrap items-center gap-4">
                            <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-3xl text-primary">
                                <FontAwesomeIcon icon={mainPassion.icon} />
                            </span>
                            <div>
                                <p className="text-sm uppercase tracking-wider text-base-content/60">Ma passion principale</p>
                                <h3 id="main-passion-title" className="font-poppins text-3xl font-bold">{mainPassion.name}</h3>
                            </div>
                        </div>
                        {mainPassion.description && (
                            <p className="text-lg text-base-content/80">{mainPassion.description}</p>
                        )}
                        {records.length > 0 && (
                            <div>
                                <h4 className="font-poppins text-xl font-bold pb-3">Mes records</h4>
                                <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                                    {records.map((record) => (
                                        <div key={record.distance} className="max-sm:odd:last:col-span-2 flex flex-col gap-1 rounded-box bg-base-200/60 border border-base-content/10 p-4 text-center">
                                            <dt className="text-sm text-base-content/70">{record.distance}</dt>
                                            <dd className="font-poppins text-2xl font-bold tabular-nums text-primary">{record.time}</dd>
                                            <dd className="text-sm tabular-nums text-base-content/60">{pace(record)}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}
                    </div>
                </article>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {passions.map((passion) => (
                        <li key={passion.name} className="card bg-base-100/70 shadow-2xl rounded-md">
                            <div className="card-body items-center text-center gap-4 py-8 max-sm:flex-row max-sm:py-5">
                                <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-2xl text-primary">
                                    <FontAwesomeIcon icon={passion.icon} />
                                </span>
                                <h3 className="font-poppins text-2xl font-bold">{passion.name}</h3>
                                {passion.description && (
                                    <p className="text-base-content/70">{passion.description}</p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
