import Image from "next/image";
import Link from "next/link";

import { focusClass, sortByNewest } from "@/lib/achievements";
import { getAchievements } from "@/lib/content";

import Section from "../ui/Section";
import { lightButton } from "../ui/button-styles";

export default async function Journey() {
  const achievements = sortByNewest(await getAchievements()).filter(({ featured }) => featured);

  return (
    <Section
      id="camino"
      title="Más allá del código"
      intro="También disfruto superar desafíos personales, explorar nuevos lugares y practicar actividades que fortalecen mi disciplina y resiliencia."
      tone="deep"
    >
      {achievements.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {achievements.map(({ id, title, image, location, year, focus }) => (
            <li key={id}>
              <Link href={`/beyond-code#${id}`} className="group flex flex-col gap-3">
                <div className="relative aspect-square overflow-hidden rounded-[14px] lg:aspect-[3/4]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 282px, 50vw"
                    className={`object-cover ${focusClass[focus]}`}
                  />
                </div>
                <div>
                  <h3 className="font-semibold leading-tight group-hover:underline lg:text-xl">
                    {title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug text-[#b9ccc1]">
                    {location}, {year}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link href="/beyond-code" className={`${lightButton} self-start`}>
        Ver mi camino
      </Link>
    </Section>
  );
}
