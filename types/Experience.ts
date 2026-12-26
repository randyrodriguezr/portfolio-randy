export interface Experience {

    id: string;

    company: string;

    position: string;

    location: string;

    start: string;

    end: string;

    description: string;

    technologies: readonly string[];

    responsibilities: readonly string[];

    url: string | null;

}