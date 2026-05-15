"use client";
import { personal } from "@/data";
import { Mail, Link2, MapPin, ArrowUpRight } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: Link2,
    label: "LinkedIn",
    value: "linkedin.com/in/harsha-ippili",
    href: personal.linkedin,
  },
  {
    icon: MapPin,
    label: "Location",
    value: personal.location,
    href: "#",
  },
];

export function Contact() {
  const ctaRef = useMagnetic<HTMLAnchorElement>();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => {
      if (!sectionRef.current) return;
      gsap.from(sectionRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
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
    <div className="container" ref={sectionRef} style={{ position: "relative", minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <h2 className="contact-headline" style={{ marginBottom: 24 }}>
        Let's build<br />something<br /><span style={{ color: "var(--accent)" }}>unforgettable.</span>
      </h2>
      <div style={{ color: "var(--text-2)", fontSize: 18, marginBottom: 36, fontFamily: "var(--font-body)" }}>
        Got an idea or want to collaborate? Let's talk.
      </div>
      <a
        ref={ctaRef}
        className="btn btn-filled magnetic"
        data-hover
        href={`mailto:${personal.email}`}
        style={{ marginBottom: 40, width: "fit-content" }}
      >
        Send a Message
      </a>
      <div style={{ display: "flex", gap: 32, marginBottom: 56, flexWrap: "wrap" }}>
        {contactLinks.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            className="contact-info-row"
            tabIndex={0}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            <link.icon size={18} style={{ marginRight: 8 }} />
            <span>{link.value}</span>
            <ArrowUpRight size={16} className="contact-arrow" />
          </a>
        ))}
      </div>
      <div className="footer">
        <span>© 2025 Ippili Sai Harsha Vardhan</span>
        <span>Designed & Built with Next.js</span>
      </div>
      {/* Animated gradient mesh background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            left: "10%",
            top: "60%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
            filter: "blur(2px)",
            animation: "contactBlob1 16s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            right: "8%",
            top: "30%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)",
            filter: "blur(2px)",
            animation: "contactBlob2 18s ease-in-out infinite alternate",
          }}
        />
        <style>{`
          @keyframes contactBlob1 {
            0% { transform: scale(1) translateY(0); }
            100% { transform: scale(1.15) translateY(-30px); }
          }
          @keyframes contactBlob2 {
            0% { transform: scale(1) translateY(0); }
            100% { transform: scale(1.12) translateY(40px); }
          }
        `}</style>
      </div>
    </div>
  );
}
