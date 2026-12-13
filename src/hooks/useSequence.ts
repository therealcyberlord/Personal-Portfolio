import { useEffect, useState } from "react";

export const prefersReducedMotion = () =>

  // accessibility setting, do not use animatino if reduced motion is set to true
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useSequence = (delays: readonly number[]) => {
  const [step, setStep] = useState(() => (prefersReducedMotion() ? delays.length : 0));

  useEffect(() => {
    if (step >= delays.length) return;
    const timer = setTimeout(() => setStep((s) => s + 1), delays[step]);
    return () => clearTimeout(timer);
  }, [step, delays]);

  return step;
};

export default useSequence;
