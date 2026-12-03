import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faPersonHiking, faTableTennisPaddleBall } from "@fortawesome/free-solid-svg-icons";
import { faTennisBall } from "@/components/passions/sport_icons";
import { same, type Localized } from "@/i18n/config";

export type RunningRecord = {
    distance: Localized;
    shortDistance?: Localized;
    km: number;
    time: string;
}

export type Race = {
    name: string;
    city?: string;
    date: string;
    distance: Localized;
    time: string;
}

export type Passion = {
    name: Localized;
    icon: IconDefinition;
}

const FIVE_K = same("5 km")
const TEN_K = same("10 km")
const FIFTEEN_K = same("15 km")
const HALF_MARATHON: Localized = { fr: "Semi-marathon", en: "Half marathon", ja: "ハーフマラソン" }

export const runningRecords: readonly RunningRecord[] = [
    { distance: FIVE_K, km: 5, time: "27:22" },
    { distance: TEN_K, km: 10, time: "57:12" },
    { distance: FIFTEEN_K, km: 15, time: "1:28:14" },
    { distance: HALF_MARATHON, shortDistance: { fr: "Semi", en: "Half", ja: "ハーフ" }, km: 21.0975, time: "2:05:10" },
]

export const races: readonly Race[] = [
    { name: "10 km de Soissons", date: "2025-05-24", distance: TEN_K, time: "1:09:14" },
    { name: "10 km de Rémus", city: "Reims", date: "2025-10-12", distance: TEN_K, time: "59:31" },
    { name: "10 km de Saint-Quentin", date: "2025-11-11", distance: TEN_K, time: "59:38" },
    { name: "Les Foulées Impériales", city: "Compiègne", date: "2026-03-29", distance: TEN_K, time: "1:04:59" },
    { name: "10 km de Soissons", date: "2026-05-30", distance: TEN_K, time: "1:04:07" },
    { name: "10 km de Guignicourt", date: "2026-06-07", distance: TEN_K, time: "1:02:04" },
    { name: "La Foulée des Sacres", city: "Reims", date: "2026-06-14", distance: TEN_K, time: "1:02:08" },
    { name: "Semi des Rois", city: "Reims", date: "2026-10-11", distance: HALF_MARATHON, time: "2:05:10" },
    { name: "Cardio Challenge Heroes", city: "Vincennes", date: "2026-11-22", distance: TEN_K, time: "57:12" },
]

export const otherPassions: readonly Passion[] = [
    { name: { fr: "Tennis", en: "Tennis", ja: "テニス" }, icon: faTennisBall },
    { name: { fr: "Randonnée", en: "Hiking", ja: "ハイキング" }, icon: faPersonHiking },
    { name: { fr: "Ping-pong", en: "Table tennis", ja: "卓球" }, icon: faTableTennisPaddleBall },
]
