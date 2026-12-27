"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

import { formatPeriod } from "@/lib/dates";
import type { Project } from "@/types/Project";

import ProjectViewer from "../modals/ProjectViewer";
import ExpandableList from "../ui/ExpandableList";
import Section from "../ui/Section";
import { primaryButton, textLink } from "../ui/button-styles";

interface ProjectsProps {
  projects: Project[];
}

const summary = ({ company, subtitle, start, end }: Project) =>
  `${company || subtitle} · ${formatPeriod(start, end)}`;

export default function Projects({ projects }: ProjectsProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  // Los destacados primero, respetando el orden del panel.
  const [main, ...others] = [
    ...projects.filter(({ featured }) => featured),
    ...projects.filter(({ featured }) => !featured),
  ];

  if (!main) return null;

  return (
    <Section id="proyectos" title="Proyectos destacados" tone="soft">
      <article className="grid overflow-hidden rounded-[20px] border border-line bg-white lg:grid-cols-[1.2fr_1fr]">
        <div className="flex items-center bg-[#e4ece7] p-4 lg:p-6">
          <Image
            src={main.image}
            alt={`Pantalla de ${main.title}`}
            width={950}
            height={456}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto max-h-[420px] w-full rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-4 p-6 lg:p-11">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-[26px] font-semibold leading-tight lg:text-[32px]">{main.title}</h3>
            <p className="text-muted">{summary(main)}</p>
          </div>
          <p>{main.description}</p>
          <p className="text-[15px] text-muted">{main.technologies.join(" · ")}</p>
          <button type="button" onClick={() => setSelected(main)} className={primaryButton}>
            Ver proyecto
          </button>
        </div>
      </article>

      <ExpandableList
        className="grid gap-9 md:grid-cols-2 lg:grid-cols-3"
        initial={3}
        moreLabel={`Ver los ${projects.length} proyectos`}
        items={others.map((project) => ({
          id: project.id,
          content: (
            <article className="flex flex-col items-start gap-3.5">
              <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[14px] border border-line bg-white">
                <Image
                  src={project.image}
                  alt={`Pantalla de ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-semibold leading-tight">{project.title}</h3>
                <p className="text-[15px] text-muted">{summary(project)}</p>
              </div>
              <p className="line-clamp-3 text-muted max-md:hidden">{project.description}</p>
              <p className="text-[15px] text-muted">{project.technologies.join(" · ")}</p>
              <button
                type="button"
                aria-label={`Ver proyecto: ${project.title}`}
                onClick={() => setSelected(project)}
                className={textLink}
              >
                Ver proyecto
              </button>
            </article>
          ),
        }))}
      />

      <ProjectViewer key={selected?.id} project={selected} onClose={close} />
    </Section>
  );
}
