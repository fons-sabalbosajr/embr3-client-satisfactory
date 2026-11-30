import { useEffect, useState } from "react";
import { isHolidaySeason } from "./holidaySeason";

// True while the decorations should show: in season and not switched off.
// Re-checks hourly so a tab left open over Dec 1 or Jan 7 turns them on or off.
export function useHolidaySeason(enabled = true) {
  const [inSeason, setInSeason] = useState(() => isHolidaySeason());

  useEffect(() => {
    const id = setInterval(() => setInSeason(isHolidaySeason()), 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return enabled !== false && inSeason;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// Follows the device's "reduce motion" setting live.
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(REDUCED_MOTION).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia?.(REDUCED_MOTION);
    if (!mq) return undefined;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}
