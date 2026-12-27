import { getTechnologies } from "@/lib/content";

import Section from "../ui/Section";

const categories = ["Backend", "Frontend", "Frameworks", "Base de Datos", "Herramientas"];

export default async function Technologies() {
  const technologies = await getTechnologies();
  const featured = technologies.filter((technology) => technology.featured);

  return (
    <Section id="tecnologias" title="Tecnologías" tone="soft">
      {featured.length > 0 && (
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {featured.map(({ id, name, years }) => (
            <li key={id} className="flex flex-col gap-0.5 border-t-[3px] border-brand pt-4">
              <strong className="text-xl font-semibold leading-tight lg:text-2xl">{name}</strong>
              <span className="text-base text-muted">
                {years} {years === 1 ? "año" : "años"}
              </span>
            </li>
          ))}
        </ul>
      )}

      <dl>
        {categories.map((category) => (
          <div
            key={category}
            className="grid gap-x-10 border-t border-line py-3.5 md:grid-cols-[200px_1fr]"
          >
            <dt className="font-semibold">{category}</dt>
            <dd className="text-muted">
              {technologies
                .filter((technology) => technology.category === category)
                .map(({ name }) => name)
                .join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
