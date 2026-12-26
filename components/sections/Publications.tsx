import { getPublications } from "@/lib/content";

import ExpandableList from "../ui/ExpandableList";
import Section from "../ui/Section";

export default async function Publications() {
  const publications = (await getPublications()).sort((a, b) => b.year - a.year);

  return (
    <Section id="publicaciones" title="Publicaciones científicas">
      <ExpandableList
        initial={7}
        initialMobile={3}
        moreLabel={`Ver las ${publications.length} publicaciones`}
        items={publications.map(({ id, title, year, url }) => ({
          id,
          content: (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[44px_1fr] gap-x-4 border-t border-line py-4 md:grid-cols-[200px_1fr] md:gap-x-10"
            >
              <span className="text-muted">{year}</span>
              <span className="max-w-[62ch] font-medium leading-snug group-hover:text-brand group-hover:underline lg:text-[19px]">
                {title}
              </span>
            </a>
          ),
        }))}
      />
    </Section>
  );
}
