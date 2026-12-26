"use client";

import { useState, type ReactNode } from "react";

import { secondaryButton } from "./button-styles";

interface ExpandableListProps {
  items: { id: string; content: ReactNode }[];
  /** Cuántos elementos se ven antes de pulsar el botón. */
  initial: number;
  /** Cuántos se ven en el celular. Por defecto, los mismos. */
  initialMobile?: number;
  moreLabel: string;
  className?: string;
}

export default function ExpandableList({
  items,
  initial,
  initialMobile = initial,
  moreLabel,
  className,
}: ExpandableListProps) {
  const [expanded, setExpanded] = useState(false);

  const visibility = (index: number) => {
    if (expanded || index < Math.min(initial, initialMobile)) return undefined;
    if (index < initial) return "max-md:hidden";
    if (index < initialMobile) return "md:hidden";
    return "hidden";
  };

  // El botón solo aparece donde quedan elementos ocultos.
  const hiddenOnMobile = items.length > initialMobile;
  const hiddenOnDesktop = items.length > initial;

  return (
    <div className="flex flex-col items-start gap-7">
      <ul className={`w-full ${className ?? ""}`}>
        {items.map(({ id, content }, index) => (
          <li key={id} className={visibility(index)}>
            {content}
          </li>
        ))}
      </ul>

      {(hiddenOnMobile || hiddenOnDesktop) && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className={`${secondaryButton} ${hiddenOnDesktop ? "" : "md:hidden"} ${hiddenOnMobile ? "" : "max-md:hidden"}`}
        >
          {expanded ? "Ver menos" : moreLabel}
        </button>
      )}
    </div>
  );
}
