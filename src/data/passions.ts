import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faPersonBiking, faPersonRunning } from "@fortawesome/free-solid-svg-icons";
import { faTennisBall } from "@/components/passions/sport_icons";

export type Passion = {
    name: string;
    icon: IconDefinition;
    description?: string;
}

export const passions: readonly Passion[] = [
    { name: "Course à pied", icon: faPersonRunning },
    { name: "Tennis", icon: faTennisBall },
    { name: "Vélo", icon: faPersonBiking },
]
