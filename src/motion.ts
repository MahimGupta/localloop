export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const spring = reducedMotion()
  ? { duration: 0 }
  : { type: "spring" as const, stiffness: 320, damping: 34 };
