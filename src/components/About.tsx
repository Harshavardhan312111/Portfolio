"use client";
import { useEffect, useRef } from "react";
import { bio, personal, skills } from "@/data";
import gsap from "gsap";

export function About() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => {
      if (leftRef.current)
        gsap.from(leftRef.current, {
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
            once: true,
          },
        });
      if (rightRef.current)
        gsap.from(rightRef.current, {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 80%",
            once: true,
          },
        });
    };
    window.addEventListener("preloaderDone", handler);
    return () => window.removeEventListener("preloaderDone", handler);
  }, []);

  return (
    <div className="container" style={{ display: "flex", gap: 80, alignItems: "flex-start", flexWrap: "wrap" }}>
      <div ref={leftRef} style={{ flex: 1.1, minWidth: 260 }}>
        <div className="label-text label-bracket" style={{ marginBottom: 24 }}>About</div>
        <div style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "clamp(1.2rem,2vw,1.55rem)", lineHeight: 1.5, marginBottom: 36 }}>
          {bio}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.entries(skills).map(([cat, list]) => (
            <div key={cat} style={{ fontSize: 15, color: "var(--text-2)", fontFamily: "var(--font-body)" }}>
              <span className="label-text" style={{ marginRight: 8 }}>{cat}:</span>
              {list.join(", ")}
            </div>
          ))}
        </div>
      </div>
      <div ref={rightRef} style={{ flex: 0.9, minWidth: 220, display: "flex", flexDirection: "column", gap: 0 }}>
        <Info label="Currently" value={`Full Stack Developer at Chronosphere`} />
        <Divider />
        <Info label="Based in" value={personal.location} />
        <Divider />
        <Info label="Education" value={personal.education.replace(/\s·\s/, " ")}/>
        <Divider />
        <Info label="Available for" value="Freelance & Full-time roles" />
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: "20px 0" }}>
      <div className="label-text" style={{ marginBottom: 6 }}>{label}</div>
      <div style={{ color: "#fff", fontSize: 17, fontWeight: 500, fontFamily: "var(--font-body)" }}>{value}</div>
    </div>
  );
}

function Divider() {
  return <div className="divider" style={{ margin: 0 }} />;
}
