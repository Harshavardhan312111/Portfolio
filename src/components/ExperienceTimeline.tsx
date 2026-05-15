"use client";
import { useEffect, useRef, useState } from "react";
import { experience } from "@/data";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";

export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => {
      if (!sectionRef.current) return;
      const rows = sectionRef.current.querySelectorAll(".exp-row");
      gsap.from(rows, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    };
    window.addEventListener("preloaderDone", handler);
    return () => window.removeEventListener("preloaderDone", handler);
  }, []);

  return (
    <div className="container" ref={sectionRef}>
      <div className="section-header">
        <div className="label-text label-bracket" style={{ marginBottom: 18 }}>Experience</div>
        <h2 className="section-title">Experience</h2>
      </div>
      <div>
        {experience.map((role, i) => (
          <div
            className="exp-row"
            key={role.id}
            tabIndex={0}
            aria-expanded={open === role.id}
            onClick={() => setOpen(open === role.id ? null : role.id)}
            onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpen(open === role.id ? null : role.id)}
            style={{ outline: "none" }}
          >
            <div className="exp-num">{role.id}</div>
            <div style={{ minWidth: 0 }}>
              <div className="exp-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {role.current && <span className="live-dot" />}
                {role.title}
              </div>
              <div className="exp-company">{role.company} · {role.location}</div>
              <AnimatePresence initial={false}>
                {open === role.id && (
                  <motion.div
                    className="exp-bullets"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    {role.bullets.map((b, j) => (
                      <div className="exp-bullet" key={j}>{b}</div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="exp-date" style={{ minWidth: 90, textAlign: "right" }}>{role.period}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
