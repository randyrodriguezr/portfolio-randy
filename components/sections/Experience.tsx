import { getExperiences } from "@/lib/content";
import { formatPeriod } from "@/lib/dates";

import ExpandableList from "../ui/ExpandableList";
import Section from "../ui/Section";

/** "01/2022" → 202201, para ordenar por fecha. */
function toSortableDate(date: string) {
  const [month, year] = date.split("/");
  return Number(`${year}${month}`);
}

export default async function Experience() {
  const experiences = (await getExperiences()).sort((a, b) => {
    // Primero los trabajos actuales
    const current = Number(b.end === "Actualidad") - Number(a.end === "Actualidad");
    return current || toSortableDate(b.start) - toSortableDate(a.start);
  });

  return (
    <Section id="experiencia" title="Experiencia">
      <ExpandableList
        initial={6}
        initialMobile={3}
        moreLabel="Ver toda la experiencia"
        items={experiences.map((experience) => ({
          id: experience.id,
          content: (
            <article className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[180px_1fr] lg:grid-cols-[200px_1fr_1.2fr] lg:py-6">
              <p className="text-base text-muted">
                {formatPeriod(experience.start, experience.end)}
              </p>
              <div>
                <h3 className="text-xl font-semibold leading-snug">{experience.position}</h3>
                <p className="font-medium text-brand">{experience.company}</p>
              </div>
              <p className="text-muted md:max-lg:col-start-2">{experience.description}</p>
            </article>
          ),
        }))}
      />
    </Section>
  );
}
