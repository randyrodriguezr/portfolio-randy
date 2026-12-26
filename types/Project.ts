export interface Project {

    id: string;

    title:string;

    subtitle:string;

    description:string;

    category:string;

    company?:string;

    location?:string;

    start:string;

    end:string;

    technologies: readonly string[];

    responsibilities: readonly string[];

    image:string;

    gallery?: readonly string[];

    website: string | null;

    github: string | null;

    article: string | null;

    featured:boolean;

}