import Image from "next/image";

import { getExperiences, getProjects, getPublications } from "@/lib/content";

import { primaryButton, secondaryButton } from "../ui/button-styles";

export default async function Hero() {
  const [experiences, projects, publications] = await Promise.all([
    getExperiences(),
    getProjects(),
    getPublications(),
  ]);

  const currentYear = new Date().getFullYear();
  const firstYear = Math.min(
    currentYear,
    ...experiences.map(({ start }) => Number(start.match(/\d{4}/)?.[0] ?? currentYear)),
  );

  const stats = [
    { value: `${currentYear - firstYear}+`, label: "años de experiencia" },
    { value: projects.length, label: "proyectos" },
    { value: publications.length, label: "artículos publicados" },
  ];

  return (
    <section className="px-5 pb-12 pt-6 md:px-10 lg:px-16 lg:pb-[88px] lg:pt-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 lg:flex-row lg:items-center lg:gap-16">
        <Image
          src="/profile/retrato.webp"
          alt="Randy Rodríguez con camisa blanca, chaleco y corbata"
          width={1200}
          height={1625}
          priority
          sizes="(min-width: 1024px) 380px, 112px"
          className="size-28 rounded-2xl object-cover object-[50%_12%] lg:order-last lg:aspect-[4/5] lg:h-auto lg:w-[380px] lg:rounded-[20px]"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-[26px]">
          <p className="text-base font-medium text-brand lg:text-lg">
            Ingeniero de Software Full Stack ·{" "}
            <span className="whitespace-nowrap">Quevedo, Ecuador</span>
          </p>

          <h1 className="text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.025em] md:text-5xl xl:text-6xl">
            Construyo sistemas ERP y aplicaciones web y móviles para empresas
          </h1>

          <p className="max-w-[56ch] text-muted lg:text-[19px]">
            Soy Randy Jimmy Rodríguez. Me apasiona construir soluciones que optimicen procesos,
            aprender nuevas tecnologías y participar en proyectos que generen impacto.
          </p>

          <div className="flex flex-wrap gap-3 max-sm:*:flex-auto">
            <a href="#proyectos" className={primaryButton}>
              Ver proyectos
            </a>
            <a href="/cv/Randy_Rodriguez_CV_ES.pdf" download className={secondaryButton}>
              CV en español
            </a>
            <a href="/cv/Randy_Rodriguez_CV_EN.pdf" download lang="en" className={secondaryButton}>
              CV in English
            </a>
          </div>

          <dl className="grid grid-cols-3 gap-5 border-t border-line pt-6">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-0.5">
                <dt className="text-[15px] leading-snug text-muted">{label}</dt>
                <dd className="text-3xl font-semibold leading-tight lg:text-[38px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
