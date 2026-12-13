"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () =>
  import("@/lib/motion-features").then((module) => module.default);

// Loads the animation code after the first view. Components use the light
// elements from "framer-motion/m" instead of "motion".
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
