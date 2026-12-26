export interface Certification {
  id: string;

  title: string;

  institution: string;

  type: "Curso" | "Taller" | "Licencia" | "Certificación" | "Certificado de Instructor";

  location: string;

  start: string;

  end: string;

  description: string;

  technologies: readonly string[];

  image: string;
}