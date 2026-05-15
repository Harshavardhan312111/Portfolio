
"use client";

import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowUpRight, Zap, Bot, Globe, Brain, Code2, Users, GamepadIcon, Eye, Search, GraduationCap } from 'lucide-react'
import { projects as allProjects } from '@/data'

// ADD metrics and icons to each project (data is in /src/data/index.ts)
const projects = allProjects

export const ProjectsGrid = React.memo(function ProjectsGrid() {
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <div className="container">
      {/* Section header */}
      <div className="section-header">
        <p className="label-text label-bracket section-label" style={{ marginBottom: 16 }}>Selected Work</p>
        <h2 className="section-title">Projects that<br />shipped to production.</h2>
      </div>

      {/* FEATURED — 01 full width */}
      <FeaturedCardLarge project={featured[0]} />

      {/* FEATURED — 02 + 03 side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20, marginBottom: 20 }} className="featured-grid">
        <FeaturedCardSmall project={featured[1]} />
        <FeaturedCardSmall project={featured[2]} />
      </div>

      {/* MORE PROJECTS */}
      <div style={{ marginTop: 80, marginBottom: 32 }}>
        <p className="label-text" style={{ color: 'var(--text-3)' }}>More Projects — {rest.length} additional builds</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="more-grid">
        {rest.map((project, i) => (
          <CompactCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  )
})

function FeaturedCardLarge({ project }: { project: any }) {
  const Icon = project.icon
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: '#111',
        border: `1px solid ${project.accentBorder}`,
        borderRadius: 20,
        padding: '52px 52px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 60,
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: project.accentColor,
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease',
      }}
      whileHover={{ y: -6, boxShadow: '0 40px 100px rgba(0,0,0,0.6)' }}
    >
      {/* Left: content */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <Icon size={16} color="var(--text-2)" />
          <span className="label-text">{project.category}</span>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
          letterSpacing: '-0.03em', lineHeight: 1.05,
          color: 'var(--text)', marginBottom: 20
        }}>{project.title}</h3>

        <p style={{ color: '#C0C7D4', fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>
          {project.description}
        </p>

        {/* Highlight callout */}
        <div style={{
          borderLeft: `2px solid ${project.accentBorder}`,
          paddingLeft: 16, marginBottom: 28,
          color: '#A0A8B4', fontSize: 14, lineHeight: 1.6, fontStyle: 'italic'
        }}>
          {project.highlight}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {project.tags.map((tag: any) => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Right: number + metrics */}
      <div style={{ textAlign: 'right' }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(5rem, 10vw, 9rem)',
          color: 'rgba(255,255,255,0.05)',
          lineHeight: 1, letterSpacing: '-0.05em',
          marginBottom: 40, userSelect: 'none'
        }}>{project.id}</div>

        {/* Metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
          {project.metrics.map((m: any, i: any) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 100, padding: '8px 18px',
              fontSize: 13, fontWeight: 600, color: '#C0C7D4',
              letterSpacing: '0.02em'
            }}>{m}</div>
          ))}
        </div>
      </div>

      {/* Corner arrow */}
      <div style={{ position: 'absolute', top: 28, right: 28 }}>
        <ArrowUpRight size={18} color="rgba(255,255,255,0.2)" />
      </div>
    </motion.div>
  )
}

function FeaturedCardSmall({ project }: { project: any }) {
  const Icon = project.icon
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: '#111', border: `1px solid ${project.accentBorder}`,
        borderRadius: 20, padding: '40px 40px',
        position: 'relative', overflow: 'hidden',
        backgroundColor: project.accentColor,
        minHeight: 380,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
      }}
      whileHover={{ y: -6, boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon size={14} color="var(--text-2)" />
            <span className="label-text">{project.category}</span>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '3.5rem',
            color: 'rgba(255,255,255,0.05)', lineHeight: 1, letterSpacing: '-0.05em'
          }}>{project.id}</span>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(1.3rem, 2vw, 1.7rem)',
          letterSpacing: '-0.025em', lineHeight: 1.1,
          color: 'var(--text)', marginBottom: 16
        }}>{project.title}</h3>

        <p style={{ color: '#B8BFC8', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
          {project.description}
        </p>

        <div style={{
          borderLeft: '2px solid rgba(255,255,255,0.12)',
          paddingLeft: 14, marginBottom: 24,
          color: '#8A919C', fontSize: 13, fontStyle: 'italic', lineHeight: 1.6
        }}>
          {project.highlight}
        </div>
      </div>

      <div>
        {/* Metrics row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {project.metrics.map((m: any, i: any) => (
            <span key={i} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 100, padding: '5px 14px',
              fontSize: 12, fontWeight: 600, color: '#A8B0BC'
            }}>{m}</span>
          ))}
        </div>
        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {project.tags.map((tag: any) => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', top: 24, right: 24 }}>
        <ArrowUpRight size={16} color="rgba(255,255,255,0.15)" />
      </div>
    </motion.div>
  )
}

function CompactCard({ project, index }: { project: any, index: any }) {
  const Icon = project.icon
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      style={{
        background: '#0F0F0F', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 16, padding: '28px 28px',
        position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1)',
        cursor: 'default',
      }}
      whileHover={{ y: -5, borderColor: 'rgba(255,255,255,0.16)' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon size={14} color="#6B7480" />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B7480' }}>{project.category}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'rgba(255,255,255,0.04)', letterSpacing: '-0.04em' }}>{project.id}</span>
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: '1.15rem', letterSpacing: '-0.02em', lineHeight: 1.2,
        color: '#E8ECF0', marginBottom: 10
      }}>{project.title}</h3>

      <p style={{ color: '#7A8290', fontSize: 13, lineHeight: 1.65, marginBottom: 16 }}>
        {project.description}
      </p>

      {/* Single standout metric */}
      <div style={{
        fontSize: 12, fontWeight: 600, color: '#8A9098',
        fontStyle: 'italic', marginBottom: 14,
        paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)'
      }}>
        → {project.metrics[0]}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {project.tags.slice(0, 3).map((tag: any) => (
          <span key={tag} className="project-tag" style={{ fontSize: 10, padding: '3px 9px' }}>{tag}</span>
        ))}
        {project.tags.length > 3 && (
          <span style={{ fontSize: 11, color: '#5A6070', alignSelf: 'center' }}>+{project.tags.length - 3}</span>
        )}
      </div>
    </motion.div>
  )
}
