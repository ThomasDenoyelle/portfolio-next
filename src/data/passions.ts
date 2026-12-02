import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faPersonHiking, faTableTennisPaddleBall } from "@fortawesome/free-solid-svg-icons";
import { faTennisBall } from "@/components/passions/sport_icons";

export type RunningRecord = {
    distance: string;
    shortDistance?: string;
    km: number;
    time: string;
}

export type Race = {
    name: string;
    city?: string;
    date: string;
    distance: string;
    time: string;
}

export type Passion = {
    name: string;
    icon: IconDefinition;
}

export const runningRecords: readonly RunningRecord[] = [
    { distance: "5 km", km: 5, time: "27:22" },
    { distance: "10 km", km: 10, time: "57:12" },
    { distance: "15 km", km: 15, time: "1:28:14" },
    { distance: "20 km", km: 20, time: "1:58:25" },
    { distance: "Semi-marathon", shortDistance: "Semi", km: 21.0975, time: "2:05:10" },
]

export const races: readonly Race[] = [
    { name: "10 km de Soissons", date: "2025-05-24", distance: "10 km", time: "1:09:14" },
    { name: "10 km de Rémus", city: "Reims", date: "2025-10-12", distance: "10 km", time: "59:31" },
    { name: "10 km de Saint-Quentin", date: "2025-11-11", distance: "10 km", time: "59:38" },
    { name: "Les Foulées Impériales", city: "Compiègne", date: "2026-03-29", distance: "10 km", time: "1:04:59" },
    { name: "10 km de Soissons", date: "2026-05-30", distance: "10 km", time: "1:04:07" },
    { name: "10 km de Guignicourt", date: "2026-06-07", distance: "10 km", time: "1:02:04" },
    { name: "La Foulée des Sacres", city: "Reims", date: "2026-06-14", distance: "10 km", time: "1:02:08" },
    { name: "Semi des Rois", city: "Reims", date: "2026-10-11", distance: "Semi-marathon", time: "2:05:10" },
    { name: "Cardio Challenge Heroes", city: "Vincennes", date: "2026-11-22", distance: "10 km", time: "57:12" },
]

export const otherPassions: readonly Passion[] = [
    { name: "Tennis", icon: faTennisBall },
    { name: "Randonnée", icon: faPersonHiking },
    { name: "Ping-pong", icon: faTableTennisPaddleBall },
]
