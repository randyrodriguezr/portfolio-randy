import type { AchievementIconName } from "@/lib/achievement-icons";

export interface Achievement {

    id: string;

    year: string;

    title: string;

    subtitle: string;

    description: string;

    details: string;

    category:
    | "Running"
    | "Montañismo"
    | "Deportes"
    | "Viajes"
    | "Voluntariado"
    | "Educación"
    | "Comunidad";

    icon: AchievementIconName;

    location: string;

    date: string;

    image: string;

    gallery: readonly string[];

    learnings: readonly string[];

    stats: readonly {
        label: string;
        value: string;
    }[];

    reflection?: string;

    featured: boolean;

    focus: "izquierda" | "centro" | "derecha";

}