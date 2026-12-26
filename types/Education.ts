export interface Education {
  id: string;

  institution: string;

  degree: string;

  location: string;

  start: string;

  end: string;

  description: string;

  technologies: readonly string[];
}