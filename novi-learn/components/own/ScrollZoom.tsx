"use client";

/**
 * SCROLL ZOOM
 *
 * Ties an element's scale to its own scroll progress through the viewport:
 * it's slightly zoomed out as it enters, reaches full size mid-viewport,
 * then zooms in a touch as it exits. Unlike Reveal/PopReveal this doesn't
 * fire once and stop - it's continuously scrubbed by scroll position, so
 * the effect keeps happening every time the section passes through view.
 */

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export default function ScrollZoom({
  children,
  className,
  range = [0.92, 1, 1.06],
}: {
  children: ReactNode;
  className?: string;
  /** [enter, mid, exit] scale values. */
  range?: [number, number, number];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], range);

  return (
    <motion.div ref={ref} className={className} style={{ scale }}>
      {children}
    </motion.div>
  );
}
