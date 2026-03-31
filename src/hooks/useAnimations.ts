"use client";
import { useEffect, useRef, type RefObject } from "react";

/**
 * Scroll-reveal hook: applies .scroll-visible when the element enters the viewport.
 * Usage: const ref = useScrollReveal(); <div ref={ref} className="scroll-reveal">…</div>
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible");
            observer.unobserve(entry.target); // fire once
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * Animated counter hook: smoothly counts from 0 to `target` over `duration` ms.
 */
export function useCounter(target: number, duration = 1800): { ref: RefObject<HTMLElement | null>; value: number } {
  const ref = useRef<HTMLElement>(null);
  const valueRef = useRef(0);
  const frameRef = useRef(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const start = performance.now();

            const animate = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              valueRef.current = Math.round(eased * target);
              if (el) el.textContent = valueRef.current.toLocaleString();

              if (progress < 1) {
                frameRef.current = requestAnimationFrame(animate);
              }
            };

            frameRef.current = requestAnimationFrame(animate);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration]);

  return { ref, value: valueRef.current };
}
