"use client";

import { useEffect, useRef, useState } from "react";

const LERP = 0.16;

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    const sync = () => {
      setEnabled(!reduce.matches && finePointer.matches);
    };

    sync();
    reduce.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);

    return () => {
      reduce.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!visible) {
        posRef.current = { x: event.clientX, y: event.clientY };
        setVisible(true);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const loop = () => {
      const { x: tx, y: ty } = targetRef.current;
      const { x, y } = posRef.current;
      const nx = x + (tx - x) * LERP;
      const ny = y + (ty - y) * LERP;
      posRef.current = { x: nx, y: ny };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerenter", onEnter);
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerenter", onEnter);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className={[
        "pointer-events-none fixed left-0 top-0 z-[120] h-2.5 w-2.5",
        "-translate-x-1/2 -translate-y-1/2 rounded-full bg-black",
        "transition-opacity duration-200",
        visible ? "opacity-95" : "opacity-0",
      ].join(" ")}
    />
  );
}

