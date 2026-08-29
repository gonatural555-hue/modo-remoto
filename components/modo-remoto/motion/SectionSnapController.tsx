"use client";

import { useSectionSnap } from "@/hooks/useSectionSnap";

/** Monta el imán de encuadre entre secciones. No renderiza nada. */
export default function SectionSnapController() {
  useSectionSnap();
  return null;
}
