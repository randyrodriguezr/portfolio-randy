"use client";

import Link from "next/link";
import { useState } from "react";

import { primaryButton, secondaryButton } from "../ui/button-styles";

const links = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#tecnologias", label: "Tecnologías" },
  { href: "/#publicaciones", label: "Publicaciones" },
  { href: "/#formacion", label: "Formación" },
  { href: "/beyond-code", label: "Mi camino" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="border-b border-line px-5 py-2.5 md:px-10 lg:px-16 xl:py-3.5">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-7">
        <Link href="/" onClick={close} className="text-lg font-semibold xl:text-xl">
          Randy Rodríguez
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className={`${secondaryButton} xl:hidden`}
        >
          {open ? "Cerrar" : "Menú"}
        </button>

        <nav
          id="menu"
          aria-label="Secciones"
          className={`${open ? "flex" : "hidden"} w-full flex-col pb-3 pt-2 xl:flex xl:w-auto xl:flex-row xl:gap-7 xl:p-0`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="flex min-h-12 items-center border-t border-line font-medium first:border-t-0 hover:text-brand xl:min-h-11 xl:border-0 xl:text-base"
            >
              {label}
            </Link>
          ))}
          <a href="#contacto" onClick={close} className={`${primaryButton} mt-3 xl:hidden`}>
            Contáctame
          </a>
        </nav>

        <a href="#contacto" className={`${primaryButton} max-xl:hidden`}>
          Contáctame
        </a>
      </div>
    </header>
  );
}
