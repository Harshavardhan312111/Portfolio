"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const [done, setDone] = useState(false);
  const numberRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame: number;
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();
    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * 100);
      if (numberRef.current) numberRef.current.textContent = value.toString();
      if (barRef.current) barRef.current.style.width = `${value}%`;
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        // Animate bar to 100% and slide up
        gsap.to(barRef.current, { width: "100%", duration: 0.3 });
        gsap.to(preloaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut",
          onComplete: () => {
            setDone(true);
            window.dispatchEvent(new Event("preloaderDone"));
          },
        });
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (done) return null;
  return (
    <div className="preloader" ref={preloaderRef}>
      <div className="preloader-number" ref={numberRef}>0</div>
      <div className="preloader-bar-wrap">
        <div className="preloader-bar" ref={barRef} />
      </div>
    </div>
  );
}
