"use client"

import { useId, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import type { Race } from "@/data/passions";
import { dateLocales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get_dictionary";

const VISIBLE_COUNT = 3

type RaceListProps = {
    races: readonly (Race & { isRecord: boolean })[];
    locale: Locale;
    labels: Dictionary["passions"];
}

export default function RaceList({ races, locale, labels }: RaceListProps) {
    const dateFormat = new Intl.DateTimeFormat(dateLocales[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    const [expanded, setExpanded] = useState(false)
    const listId = useId()
    const hiddenCount = races.length - VISIBLE_COUNT
    const shown = expanded ? races : races.slice(0, VISIBLE_COUNT)

    return (
        <div className="flex flex-col items-center gap-3">
            <ol id={listId} className="w-full flex flex-col divide-y divide-line rounded-box border border-line">
                {shown.map((race) => (
                    <li key={`${race.name}-${race.date}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-0.5 px-4 py-2.5 text-sm sm:grid-cols-[9.5rem_1fr_auto_auto]">
                        <time dateTime={race.date} className="text-base-content/60">{dateFormat.format(new Date(race.date))}</time>
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 max-sm:col-span-2">
                            <span className="font-bold">{race.name}</span>
                            {race.city && <span className="text-base-content/60">{race.city}</span>}
                        </span>
                        <span className="badge badge-soft badge-info border-line-accent text-primary whitespace-nowrap max-sm:hidden">{race.distance[locale]}</span>
                        <span className="font-poppins font-bold tabular-nums text-primary text-right max-sm:row-start-1 max-sm:col-start-2">
                            <span className="sm:hidden font-normal text-base-content/60">{race.distance[locale]} · </span>
                            {race.time}
                        </span>
                        {race.isRecord && (
                            <span className="badge badge-sm badge-primary whitespace-nowrap justify-self-end col-span-2 sm:col-start-3">{labels.personalBest}</span>
                        )}
                    </li>
                ))}
            </ol>
            {hiddenCount > 0 && (
                <button
                    type="button"
                    onClick={() => setExpanded((value) => !value)}
                    aria-expanded={expanded}
                    aria-controls={listId}
                    className="btn btn-ghost btn-sm"
                >
                    {expanded ? labels.showLess : `${labels.showMore} (${hiddenCount})`}
                    <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`} />
                </button>
            )}
        </div>
    )
}
