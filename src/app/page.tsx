import { Preloader } from "@/components/Preloader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { marquee } from "@/data";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main className="grain">
        <section id="hero">
          <Hero />
        </section>

        {/* Marquee strip */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {marquee.concat(marquee).flatMap((t, i) => [
              <span className="marquee-item" key={t + i}>{t}</span>,
              <span className="marquee-item marquee-sep" key={t + "-dot-" + i}>◆</span>
            ])}
          </div>
        </div>
        <section id="about" className="section">
          <About />
        </section>
        <section id="experience" className="section">
          <ExperienceTimeline />
        </section>
        <section id="projects" className="section">
          <ProjectsGrid />
        </section>
        <section id="certifications" className="section">
          <Certifications />
        </section>
        <section id="contact" className="section">
          <Contact />
        </section>
      </main>
    </>
  );
}
