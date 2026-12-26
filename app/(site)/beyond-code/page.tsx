import type { Metadata } from "next";

import AchievementSection from "@/components/beyond-code/AchievementSection";
import Hero from "@/components/beyond-code/Hero";
import { getAchievements } from "@/lib/content";

export const metadata: Metadata = {
  title: "Más allá del código | Randy Rodríguez",
  description: "Mi historia fuera del desarrollo de software.",
};

export default async function BeyondCodePage() {
  const achievements = await getAchievements();

  return (
    <>
      <Hero />
      <AchievementSection achievements={achievements} />
    </>
  );
}
