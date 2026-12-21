import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "./motion";

export function useEase(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const startVal = from.current;
    if (reducedMotion() || startVal === target) {
      from.current = target;
      setShown(target);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 320);
      const e = 1 - (1 - k) ** 3;
      setShown(Math.round(startVal + (target - startVal) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}
