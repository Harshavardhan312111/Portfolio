"use client";
import { useEffect, useRef } from "react";
import { personal } from "@/data";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";

const headline = personal.tagline;
const descriptor =
  "Full Stack Developer at Chronosphere (AI Venture of MVA Burhanpur) specializing in AI, robotics, and automation.";
const stats = ["11+ Projects", "3 Companies", "2 Years"];

function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span className="split-word" key={i}>
      {word.split("").map((char, j) => (
        <span className="split-char" key={j}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  ));
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const cta1 = useMagnetic<HTMLButtonElement>();
  const cta2 = useMagnetic<HTMLButtonElement>();

  useEffect(() => {
    const handler = () => {
      if (!heroRef.current) return;
      const chars = heroRef.current.querySelectorAll(".split-char");
      gsap.from(chars, {
        yPercent: 110,
        duration: 0.45,
        ease: "cubic-bezier(0.22,1,0.36,1)",
        stagger: 0.018,
        delay: 0.1,
      });
      gsap.fromTo(
        heroRef.current.querySelectorAll(".hero-fade"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.5, ease: "cubic-bezier(0.22,1,0.36,1)" }
      );
    };
    window.addEventListener("preloaderDone", handler);
    return () => window.removeEventListener("preloaderDone", handler);
  }, []);

  return (
    <section className="container" ref={heroRef} style={{ position: "relative", paddingTop: 32 }}>
      {/* Specialty tags row */}
      <div className="specialty-tags hero-fade" style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {['AI Systems', 'Robotics', 'Full Stack', 'Automation', 'RAG / LLMs'].map(tag => (
          <span key={tag} style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#8A919C',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 100, padding: '5px 14px'
          }}>{tag}</span>
        ))}
      </div>
      {/* Section label */}
      <div className="label-text label-bracket hero-fade" style={{ marginBottom: 32 }}>
        AI Systems & Full Stack Engineer
      </div>
      {/* Headline */}
      <h1 className="display hero-title" style={{ marginBottom: 12, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}>
        AI Systems &<br />Full Stack Engineer.
      </h1>
      {/* Subline */}
      <div className="hero-fade" style={{ maxWidth: 540, color: "var(--text-2)", fontFamily: "var(--font-body)", fontWeight: 400, fontSize: 18, marginBottom: 0 }}>
        I build production-grade systems — from autonomous robots to multi-agent AI pipelines to enterprise automation. Based in Visakhapatnam, working globally.
      </div>
      {/* Credibility strip */}
      <div className="stats-strip hero-fade" style={{ display: 'flex', gap: 32, margin: '32px 0', paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {[
          { number: '11+', label: 'Production Projects' },
          { number: '3', label: 'Companies' },
          { number: '2yrs', label: 'Experience' },
          { number: '∞', label: 'Things Automated' },
        ].map(s => (
          <div key={s.label}>
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      {/* CTA row */}
      <div style={{ display: "flex", gap: 20, marginBottom: 56 }} className="hero-fade">
        <button
          ref={cta1}
          className="btn btn-filled magnetic"
          data-hover
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
        >
          View Projects
        </button>
        <a
          ref={cta2 as any}
          className="btn btn-outlined magnetic"
          data-hover
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download CV
        </a>
      </div>
      {/* Scroll indicator */}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-end" }}>
        <div className="hero-fade" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div className="scroll-line" />
          <ArrowDown size={18} style={{ color: "var(--text-2)" }} />
        </div>
      </div>
      {/* BG gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: -1,
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(124,58,237,0.05) 0%, transparent 70%)",
        }}
      />
    </section>
  );
}
