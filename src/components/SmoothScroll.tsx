"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.09,
      direction: "vertical",
      gestureDirection: "vertical",
      wheelMultiplier: 1.1,
      touchMultiplier: 2,
      normalizeWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time * 1000);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
