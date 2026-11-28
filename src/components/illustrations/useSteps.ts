import { useEffect, useRef, useState } from "react";

/**
 * Drives a looping, step-based illustration.
 * - The timer runs only while the element is on screen (IntersectionObserver), and stops when it leaves.
 * - Under prefers-reduced-motion it jumps to `finalStep` and never ticks.
 * - The first render is always step 0, so prerendered HTML and hydration match.
 */
export const useSteps = (intervalMs: number, finalStep: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;

    const stop = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };
    const start = () => {
      if (timer !== undefined || reduce.matches || !visible) return;
      timer = window.setInterval(() => setStep((s) => s + 1), intervalMs);
    };
    const applyMotionPref = () => {
      if (reduce.matches) {
        stop();
        setStep(finalStep);
      } else {
        start();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    applyMotionPref();
    reduce.addEventListener("change", applyMotionPref);

    return () => {
      io.disconnect();
      stop();
      reduce.removeEventListener("change", applyMotionPref);
    };
  }, [intervalMs, finalStep]);

  return { ref, step };
};

/** Shared outer frame: 16:10, scales with its container via cqw units. */
export const frameStyle = (background: string, color = "#141414"): React.CSSProperties => ({
  containerType: "inline-size",
  width: "100%",
  aspectRatio: "16 / 10",
  boxSizing: "border-box",
  border: "1px solid #CFCBC1",
  borderRadius: 6,
  overflow: "hidden",
  background,
  fontFamily: "Inter, sans-serif",
  color,
  position: "relative",
});

export const mono = "'JetBrains Mono', monospace";
