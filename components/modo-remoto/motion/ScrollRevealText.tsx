"use client";

import { useRef, type ReactNode } from "react";
import { useViewportPresence } from "@/hooks/useViewportPresence";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

type RevealMode = "line" | "word";

type ScrollRevealTextProps = {
  /** Texto accesible completo */
  text: string;
  /** Líneas predefinidas; si no se pasan, se usa text como una línea */
  lines?: string[];
  mode?: RevealMode;
  className?: string;
  lineClassName?: string;
  staggerMs?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  id?: string;
};

export function ScrollRevealText({
  text,
  lines,
  mode = "line",
  className = "",
  lineClassName = "",
  staggerMs = 80,
  as: Tag = "div",
  id,
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const isVisible = useViewportPresence(ref, { disabled: reduceMotion });
  const revealed = reduceMotion || isVisible;

  const segments =
    mode === "word"
      ? text.split(/\s+/).filter(Boolean)
      : lines ?? text.split("\n").filter(Boolean);

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} id={id}>
      {segments.map((segment, index) => (
        <span
          key={`${segment}-${index}`}
          className={`inline-block transition-all duration-500 ease-out ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          } ${lineClassName}`}
          style={{ transitionDelay: reduceMotion ? "0ms" : `${index * staggerMs}ms` }}
        >
          {segment}
          {mode === "word" && index < segments.length - 1 ? "\u00A0" : null}
          {mode === "line" && index < segments.length - 1 ? <br /> : null}
        </span>
      ))}
    </Tag>
  );
}

type ScrollRevealChildrenProps = {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
};

/** Reveal escalonado para hijos directos (CTA, etiquetas). */
export function ScrollRevealChildren({
  children,
  className = "",
  staggerMs = 100,
}: ScrollRevealChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const isVisible = useViewportPresence(ref, { disabled: reduceMotion });
  const revealed = reduceMotion || isVisible;

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              className={`transition-all duration-500 ease-out ${
                revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: reduceMotion ? "0ms" : `${i * staggerMs}ms` }}
            >
              {child}
            </div>
          ))
        : (
            <div
              className={`transition-all duration-500 ease-out ${
                revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {children}
            </div>
          )}
    </div>
  );
}
