"use client";

import { useEffect, useLayoutEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

import { useReducedMotionPreference } from "@/components/SmoothScroll";
import { cn } from "@/lib/utils";

interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number;
  startValue?: number;
  direction?: "up" | "down";
  delay?: number;
  decimalPlaces?: number;
}

function formatNumber(n: number, decimalPlaces: number) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(n.toFixed(decimalPlaces)));
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  ...props
}: NumberTickerProps) {
  const reduce = useReducedMotionPreference();
  const firstValue = direction === "down" ? value : startValue;
  const finalValue = direction === "down" ? startValue : value;
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(firstValue);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  /* The registry version renders `startValue` in JSX, so the server HTML said
     "0 skills · 0 commands · 0 reference docs" and only counted up once JS ran.
     Every crawler and answer engine reads that HTML: on a site whose argument is
     measured values, shipping zeroes to the machines is the worst possible lie,
     and it fails our own audit checklist ("content in initial DOM, not
     script-injected"). So JSX now renders the REAL value, and the client resets
     to the start in a layout effect — before paint, so there is no flash. */
  useLayoutEffect(() => {
    const alreadyReduced = reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ref.current) {
      ref.current.textContent = formatNumber(alreadyReduced ? finalValue : springValue.get(), decimalPlaces);
    }
  }, [reduce, springValue, finalValue, decimalPlaces]);

  useEffect(() => {
    if (reduce || !isInView) return;
    const timer = setTimeout(() => motionValue.set(finalValue), delay * 1000);
    return () => clearTimeout(timer);
  }, [motionValue, isInView, delay, finalValue, reduce]);

  useEffect(() => {
    if (reduce) return;
    return springValue.on("change", latest => {
      if (ref.current) ref.current.textContent = formatNumber(latest, decimalPlaces);
    });
  }, [springValue, decimalPlaces, reduce]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums text-ink", className)} {...props}>
      {formatNumber(finalValue, decimalPlaces)}
    </span>
  );
}
