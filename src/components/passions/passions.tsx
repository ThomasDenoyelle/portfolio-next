import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFlagCheckered, faPersonRunning, faStopwatch } from "@fortawesome/free-solid-svg-icons";
import SectionTitle from "@/components/ui/SectionTitle";
import { otherPassions, races, runningRecords } from "@/data/passions";
import { pace } from "@/components/passions/running_records";
import RaceList from "@/components/passions/race_list";

export default function Passions() {
    const sortedRaces = [...races]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((race) => ({
            ...race,
            isRecord: runningRecords.some((record) => record.distance === race.distance && record.time === race.time),
        }))

    return (
        <section id="passions" aria-labelledby="passions-title" className="flex flex-col w-full px-10 max-sm:px-4 pt-12 pb-14 scroll-mt-16">
            <SectionTitle id="passions-title" className="pb-5">Passions</SectionTitle>
            <p className="text-center text-lg text-base-content/70 pt-2 text-balance">
                En dehors du code, je fais beaucoup de sport, et surtout de la course à pied.
            </p>

            <article aria-labelledby="running-title" className="card bg-base-100/70 shadow-2xl rounded-md border border-line-strong mt-10 w-full max-w-5xl mx-auto">
                <div className="card-body grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_11rem]">
                    <div className="flex min-w-0 flex-col gap-5">
                        {/* Mobile : titre sur toute la largeur, records dans une colonne ajustée à leur contenu (auto), dessin qui remplit le reste (1fr).
                            À partir de sm : dessin dans une 2e colonne à droite du titre et des records. */}
                        <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-5 sm:grid-cols-[1fr_10rem] sm:gap-x-6 lg:grid-cols-[1fr_11rem]">
                            <div className="col-span-2 flex items-center gap-3 sm:col-span-1 sm:col-start-1">
                                <span aria-hidden="true" className="flex size-10 sm:size-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-primary/10 text-lg sm:text-xl text-primary">
                                    <FontAwesomeIcon icon={faPersonRunning} />
                                </span>
                                <div>
                                    <p className="text-[0.625rem] sm:text-xs uppercase tracking-wider text-base-content/60">Ma passion principale</p>
                                    <h3 id="running-title" className="font-poppins text-xl sm:text-2xl font-bold whitespace-nowrap">Course à pied</h3>
                                </div>
                            </div>

                            {/* Le WebP ne contient que la transparence du trait : il sert de masque, et la couleur vient du thème (bg-base-content). */}
                            <div
                                role="img"
                                aria-label="Dessin au trait de Thomas après les 10 km de Rémus à Reims, souriant et montrant sa médaille"
                                className="col-start-2 row-start-2 aspect-[5/6] w-full self-center bg-base-content sm:row-span-2 sm:row-start-1"
                                style={{
                                    maskImage: "url(/passions/course-trait.webp)",
                                    maskSize: "contain",
                                    maskRepeat: "no-repeat",
                                    maskPosition: "center",
                                }}
                            />
                            <section aria-labelledby="records-title" className="col-start-1 row-start-2 sm:min-w-0">
                                <h4 id="records-title" className="flex items-center gap-2 whitespace-nowrap font-poppins text-base sm:text-lg font-bold pb-3">
                                    <FontAwesomeIcon icon={faStopwatch} aria-hidden="true" className="text-primary" />
                                    Mes records
                                </h4>
                                <dl className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2">
                                    {runningRecords.map((record) => (
                                        <div key={record.distance} className="flex flex-col gap-0.5 rounded-box bg-base-200/60 border border-line px-2 sm:px-3 py-1.5 sm:py-2">
                                            <dt className="text-xs text-base-content/70">
                                                {record.shortDistance ? (
                                                    <>
                                                        <span className="lg:hidden">{record.shortDistance}</span>
                                                        <span className="max-lg:hidden">{record.distance}</span>
                                                    </>
                                                ) : record.distance}
                                            </dt>
                                            <dd className="font-poppins text-base sm:text-xl font-bold tabular-nums text-primary">{record.time}</dd>
                                            <dd className="text-[0.6875rem] sm:text-xs tabular-nums text-base-content/60">{pace(record)}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        </div>

                        {sortedRaces.length > 0 && (
                            <section aria-labelledby="races-title">
                                <h4 id="races-title" className="flex items-center gap-2 font-poppins text-lg font-bold pb-3">
                                    <FontAwesomeIcon icon={faFlagCheckered} aria-hidden="true" className="text-primary" />
                                    Mes courses
                                </h4>
                                <RaceList races={sortedRaces} />
                            </section>
                        )}
                    </div>

                    <aside aria-labelledby="other-passions-title" className="flex flex-col gap-3 border-line max-lg:border-t max-lg:pt-5 lg:border-l lg:pl-6">
                        <h4 id="other-passions-title" className="text-xs uppercase tracking-wider text-base-content/60 max-lg:text-center">Et aussi</h4>
                        <ul className="flex flex-wrap justify-center gap-2 lg:flex-col">
                            {otherPassions.map((passion) => (
                                <li key={passion.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-base-200/60 px-4 py-2">
                                    <FontAwesomeIcon icon={passion.icon} aria-hidden="true" className="text-primary" />
                                    {passion.name}
                                </li>
                            ))}
                        </ul>
                    </aside>
                </div>
            </article>
        </section>
    )
}
