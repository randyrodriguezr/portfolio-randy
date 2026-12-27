import "server-only";

import { createReader } from "@keystatic/core/reader";

import keystaticConfig from "@/keystatic.config";
import type { Achievement } from "@/types/Achievement";
import type { Certification } from "@/types/Certification";
import type { Education } from "@/types/Education";
import type { Experience } from "@/types/Experience";
import type { Project } from "@/types/Project";
import type { Publication } from "@/types/Publication";
import type { Technology } from "@/types/Technology";

const { collections, singletons } = createReader(process.cwd(), keystaticConfig);

/** Foto de perfil de la portada. */
export async function getProfilePhoto(): Promise<string> {
  const { photo } = await singletons.portada.readOrThrow();
  return photo;
}

/** Ordena por el campo "Orden" del panel (vacío al final) y usa el nombre del archivo como id. */
function toSortedItems<T extends { order: number | null }>(
  entries: { slug: string; entry: T }[],
): (T & { id: string })[] {
  return entries
    .map(({ slug, entry }) => ({ ...entry, id: slug }))
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

export async function getEducation(): Promise<Education[]> {
  return toSortedItems(await collections.educacion.all());
}

export async function getExperiences(): Promise<Experience[]> {
  return toSortedItems(await collections.experiencia.all());
}

export async function getPublications(): Promise<Publication[]> {
  return toSortedItems(await collections.publicaciones.all());
}

export async function getCertifications(): Promise<Certification[]> {
  return toSortedItems(await collections.certificaciones.all());
}

export async function getProjects(): Promise<Project[]> {
  return toSortedItems(await collections.proyectos.all());
}

export async function getTechnologies(): Promise<Technology[]> {
  return toSortedItems(await collections.tecnologias.all());
}

export async function getAchievements(): Promise<Achievement[]> {
  return toSortedItems(await collections.camino.all());
}
