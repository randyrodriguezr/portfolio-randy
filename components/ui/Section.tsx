import type { ReactNode } from "react";

const tones = {
  white: "bg-white",
  soft: "bg-soft",
  deep: "bg-deep text-white",
};

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  tone?: keyof typeof tones;
  children: ReactNode;
}

export default function Section({ id, title, intro, tone = "white", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`px-5 py-14 md:px-10 lg:px-16 lg:py-24 ${tones[tone]}`}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 lg:gap-12">
        <div className="flex flex-col gap-3">
          <h2
            id={`${id}-titulo`}
            className="text-3xl font-semibold leading-tight tracking-tight lg:text-[42px]"
          >
            {title}
          </h2>
          {intro && <p className="max-w-[58ch] text-[#d3e0d8]">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
