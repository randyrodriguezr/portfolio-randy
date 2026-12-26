import { getCertifications, getEducation } from "@/lib/content";
import { formatPeriod } from "@/lib/dates";

import ExpandableList from "../ui/ExpandableList";
import Section from "../ui/Section";
import Certifications from "./Certifications";

export default async function Formation() {
  const [education, certifications] = await Promise.all([getEducation(), getCertifications()]);

  return (
    <Section id="formacion" title="Formación" tone="soft">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-brand">Estudios</h3>
          <ExpandableList
            initial={4}
            moreLabel={`Ver los ${education.length} estudios`}
            items={education
              .sort((a, b) => Number(b.start) - Number(a.start))
              .map(({ id, degree, institution, start, end }) => ({
                id,
                content: (
                  <div className="border-t border-line py-4">
                    <h4 className="text-lg font-semibold leading-snug">{degree}</h4>
                    <p className="mt-1 text-base text-muted">
                      {institution} ·{" "}
                      <span className="whitespace-nowrap">
                        {end === "En curso" ? end : formatPeriod(start, end)}
                      </span>
                    </p>
                  </div>
                ),
              }))}
          />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-brand">Certificaciones</h3>
          <Certifications
            certifications={certifications.sort((a, b) => Number(b.end) - Number(a.end))}
          />
        </div>
      </div>
    </Section>
  );
}
