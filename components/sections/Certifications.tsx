"use client";

import { useCallback, useState } from "react";

import { formatPeriod } from "@/lib/dates";
import type { Certification } from "@/types/Certification";

import ImageViewer from "../modals/ImageViewer";
import ExpandableList from "../ui/ExpandableList";

interface CertificationsProps {
  certifications: Certification[];
}

export default function Certifications({ certifications }: CertificationsProps) {
  const [selected, setSelected] = useState<Certification | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <ExpandableList
        initial={4}
        moreLabel={`Ver las ${certifications.length} certificaciones`}
        items={certifications.map((certification) => ({
          id: certification.id,
          content: (
            <button
              type="button"
              onClick={() => setSelected(certification)}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 border-t border-line py-4 text-left"
            >
              <span>
                <span className="block text-lg font-semibold leading-snug group-hover:text-brand">
                  {certification.title}
                </span>
                <span className="mt-1 block text-base text-muted">
                  {certification.institution} ·{" "}
                  {formatPeriod(certification.start, certification.end)}
                </span>
              </span>
              <span className="shrink-0 text-base font-semibold text-brand underline underline-offset-4">
                Ver
              </span>
            </button>
          ),
        }))}
      />

      <ImageViewer
        open={selected !== null}
        images={selected ? [selected.image] : []}
        title={selected?.title}
        onClose={close}
      />
    </>
  );
}
