import type { RunningRecord } from "@/data/passions";

function toSeconds(time: string): number {
    return time.split(":").reduce((total, part) => total * 60 + Number(part), 0)
}

export function pace(record: RunningRecord): string {
    const secondsPerKm = Math.round(toSeconds(record.time) / record.km)
    const minutes = Math.floor(secondsPerKm / 60)
    const seconds = String(secondsPerKm % 60).padStart(2, "0")
    return `${minutes}:${seconds} /km`
}
