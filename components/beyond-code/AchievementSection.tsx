"use client";

import Image from "next/image";
import { useState } from "react";

import { focusClass, sortByNewest } from "@/lib/achievements";
import type { Achievement } from "@/types/Achievement";

import Section from "../ui/Section";
import { textLink } from "../ui/button-styles";
import AchievementModal from "./AchievementModal";

interface AchievementSectionProps {
  achievements: Achievement[];
}

export default function AchievementSection({ achievements }: AchievementSectionProps) {
  const sorted = sortByNewest(achievements);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <Section id="mi-camino" title="Mi camino">
      <ol className="flex flex-col gap-12 lg:gap-16">
        {sorted.map((achievement, index) => (
          <li
            key={achievement.id}
            id={achievement.id}
            className="grid scroll-mt-6 gap-5 md:grid-cols-2 md:items-center md:gap-10 lg:gap-16"
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-soft">
              <Image
                src={achievement.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className={`object-cover ${focusClass[achievement.focus]}`}
              />
            </div>
            <div className="flex flex-col items-start gap-3">
              <p className="text-base text-muted">
                {achievement.date} · {achievement.location}
              </p>
              <div>
                <h3 className="text-2xl font-semibold leading-tight lg:text-[32px]">
                  {achievement.title}
                </h3>
                <p className="mt-1 font-medium text-brand">{achievement.subtitle}</p>
              </div>
              <p className="max-w-[56ch] text-muted">{achievement.description}</p>
              <button
                type="button"
                aria-label={`Ver experiencia: ${achievement.title}`}
                onClick={() => setActiveIndex(index)}
                className={textLink}
              >
                Ver experiencia
              </button>
            </div>
          </li>
        ))}
      </ol>

      <AchievementModal
        open={activeIndex !== null}
        achievements={sorted}
        activeIndex={activeIndex ?? 0}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </Section>
  );
}
