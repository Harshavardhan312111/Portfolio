"use client";
import { certifications, hackathons } from "@/data";
import { Award, Trophy } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Certifications() {
  const certRef = useRef<HTMLDivElement>(null);
  const hackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => {
      if (certRef.current) {
        const rows = certRef.current.querySelectorAll(".cert-row");
        gsap.from(rows, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: certRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
      if (hackRef.current) {
        const rows = hackRef.current.querySelectorAll(".cert-row");
        gsap.from(rows, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: hackRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
    };
    window.addEventListener("preloaderDone", handler);
    return () => window.removeEventListener("preloaderDone", handler);
  }, []);

  return (
    <div className="container" style={{ display: "flex", gap: 64, flexWrap: "wrap" }}>
      <div style={{ flex: 1, minWidth: 260 }}>
        <div className="label-text label-bracket" style={{ marginBottom: 18 }}>Certifications</div>
        <div ref={certRef}>
          {certifications.map((c, i) => (
            <div className="cert-row" key={i} tabIndex={0}>
              <Award size={16} />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 260 }}>
        <div className="label-text label-bracket" style={{ marginBottom: 18 }}>Hackathons</div>
        <div ref={hackRef}>
          {hackathons.map((h, i) => (
            <div className="cert-row" key={i} tabIndex={0}>
              <Trophy size={16} />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
