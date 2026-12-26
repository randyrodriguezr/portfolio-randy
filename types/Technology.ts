export interface Technology {

    id: string;

    name: string;

    category: string;

    icon: string;

    level: number;

    years: number;

    description: string;

    projects: readonly string[];

    featured: boolean;

}
