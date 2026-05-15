"use client";
import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (cursor.current) {
        cursor.current.style.left = `${e.clientX}px`;
        cursor.current.style.top = `${e.clientY}px`;
      }
    };
    document.addEventListener("mousemove", handleMove);

    let frame: number;
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.1);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.1);
      if (ring.current) {
        ring.current.style.left = `${ringPos.current.x}px`;
        ring.current.style.top = `${ringPos.current.y}px`;
      }
      frame = requestAnimationFrame(animate);
    };
    animate();

    // Hover effect
    const hoverables = Array.from(document.querySelectorAll("a, button, [data-hover]"));
    const addExpand = () => cursor.current?.classList.add("expand");
    const removeExpand = () => cursor.current?.classList.remove("expand");
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", addExpand);
      el.addEventListener("mouseleave", removeExpand);
    });

    return () => {
      document.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", addExpand);
        el.removeEventListener("mouseleave", removeExpand);
      });
    };
  }, []);

  if (typeof window !== "undefined" && window.innerWidth < 768) return null;
  return (
    <>
      <div ref={cursor} className="cursor" style={{ left: 0, top: 0 }} />
      <div ref={ring} className="cursor-ring" style={{ left: 0, top: 0 }} />
    </>
  );
}
