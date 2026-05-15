"use client";
import { useEffect, useRef, useState } from "react";
import { personal } from "@/data";
import gsap from "gsap";

const LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate in after preloader
  useEffect(() => {
    const handler = () => {
      if (navRef.current) {
        gsap.fromTo(
          navRef.current,
          { y: -100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
        );
      }
    };
    window.addEventListener("preloaderDone", handler);
    return () => window.removeEventListener("preloaderDone", handler);
  }, []);

  // Smooth scroll
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = (el as HTMLElement).offsetTop;
      window.scrollTo({ top: top - 48, behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`nav${scrolled ? " scrolled" : ""}`}
      aria-label="Main navigation"
    >
      <a href="#hero" className="nav-logo" tabIndex={0} aria-label="Home">
        {personal.short}
      </a>
      <ul className="nav-links">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="nav-link"
              tabIndex={0}
              onClick={(e) => handleNav(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`hamburger${mobileOpen ? " open" : ""}`}
        aria-label="Open menu"
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={`mobile-menu${mobileOpen ? " open" : ""}`} id="mobile-menu">
        {LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-menu-link"
            tabIndex={mobileOpen ? 0 : -1}
            style={{ transitionDelay: mobileOpen ? `${0.12 + i * 0.08}s` : "0s" }}
            onClick={(e) => handleNav(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
