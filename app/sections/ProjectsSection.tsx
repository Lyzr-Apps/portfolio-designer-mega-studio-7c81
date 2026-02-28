'use client'

import React, { useEffect, useRef, useState } from 'react'
import { FiX, FiArrowLeft } from 'react-icons/fi'

const CATEGORIES = ['All', 'Web Design', 'Logo Design', 'Graphic Design', 'SVG/Vector']

interface Project {
  id: number
  title: string
  category: string
  desc: string
  gradient: string
  problem: string
  process: string
  solution: string
  outcomes: string[]
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'EcoTrack Dashboard',
    category: 'Web Design',
    desc: 'A sustainability metrics dashboard with clean data visualization and intuitive UX',
    gradient: 'from-amber-100 to-orange-100',
    problem: 'EcoTrack needed a way to present complex environmental data in an accessible format for non-technical stakeholders.',
    process: 'Conducted user interviews with 15 stakeholders, mapped data flows, created low-fi wireframes, iterated through 3 design sprints.',
    solution: 'A modular dashboard with customizable widgets, real-time data streaming, and exportable reports with a clean, minimal aesthetic.',
    outcomes: ['42% increase in daily active users', 'Reduced data interpretation time by 60%', 'NPS score improved from 32 to 71'],
  },
  {
    id: 2,
    title: 'Artisan Brew',
    category: 'Logo Design',
    desc: 'Brand identity and logo design for a premium craft brewery',
    gradient: 'from-yellow-100 to-amber-100',
    problem: 'Artisan Brew was entering a saturated market and needed a brand identity that conveyed craftsmanship and premium quality.',
    process: 'Researched 30+ competitor brands, developed mood boards, sketched 50+ concepts, refined top 3 directions with the client.',
    solution: 'A hand-crafted logo combining typography and illustration that captures the artisanal brewing process, with a full brand guideline system.',
    outcomes: ['Brand recognition increased 65% in first quarter', 'Successfully launched in 12 retail locations', 'Design featured in Brand New design publication'],
  },
  {
    id: 3,
    title: 'MindfulMe',
    category: 'Web Design',
    desc: 'Mobile health app UX redesign improving user engagement by 40%',
    gradient: 'from-teal-50 to-emerald-100',
    problem: 'The existing app had a 70% drop-off after onboarding. Users found the meditation journey fragmented and unintuitive.',
    process: 'Analyzed user behavior with heatmaps, conducted 20 user interviews, A/B tested 5 navigation patterns, validated with prototype testing.',
    solution: 'A personalized onboarding flow, simplified navigation with a daily journey concept, and calming micro-interactions throughout.',
    outcomes: ['40% increase in user engagement', 'Session duration grew from 4 to 11 minutes', 'App Store rating improved from 3.2 to 4.7'],
  },
  {
    id: 4,
    title: 'CityPulse',
    category: 'SVG/Vector',
    desc: 'SVG-based interactive city map for tourism and navigation',
    gradient: 'from-blue-50 to-indigo-100',
    problem: 'The city tourism board needed an interactive, lightweight map solution that worked across all devices without heavy frameworks.',
    process: 'Mapped 200+ points of interest, designed scalable SVG components, built interactive prototypes, tested accessibility with screen readers.',
    solution: 'A fully responsive SVG map system with filterable categories, animated transitions, and offline support using efficient vector graphics.',
    outcomes: ['Loaded 3x faster than previous Google Maps integration', '89% user satisfaction in usability testing', 'Adopted by 4 additional cities'],
  },
  {
    id: 5,
    title: 'Luxe Living',
    category: 'Graphic Design',
    desc: 'Print and digital marketing materials for a luxury real estate firm',
    gradient: 'from-stone-100 to-zinc-100',
    problem: 'Luxe Living needed a cohesive visual language across brochures, social media, and property listings that conveyed exclusivity.',
    process: 'Audited existing materials, defined a visual system with typography and color rules, designed templates for 8 material types.',
    solution: 'A comprehensive design system with print-ready templates, social media kits, and property showcase layouts with elegant typography.',
    outcomes: ['Lead conversion increased by 28%', 'Social media engagement up 150%', 'Client described materials as best in market segment'],
  },
  {
    id: 6,
    title: 'TechFlow',
    category: 'Web Design',
    desc: 'SaaS platform dashboard redesign focusing on developer experience',
    gradient: 'from-violet-50 to-purple-100',
    problem: 'Developers found the existing dashboard overwhelming, leading to slow adoption and frequent support tickets.',
    process: 'Ran developer workshops, analyzed support ticket patterns, designed a component library, built and tested interactive prototypes.',
    solution: 'A redesigned dashboard with contextual help, keyboard shortcuts, a command palette, and a dark mode option for developer comfort.',
    outcomes: ['Support tickets reduced by 55%', 'Developer onboarding time cut from 3 days to 4 hours', 'Platform NPS increased to 82'],
  },
]

export default function ProjectsSection() {
  const [visible, setVisible] = useState(false)
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.08 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 md:py-32 px-6 lg:px-8 bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            Selected Projects
          </h2>
          <div className="w-12 h-px bg-primary mt-4" />
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-[0.12em] font-light px-5 py-2 border transition-all duration-200 ${filter === cat ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden text-left bg-card border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Gradient placeholder */}
              <div className={`h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <span className="font-serif text-2xl text-foreground/20 font-light tracking-[0.1em]">
                  {project.title.split(' ').map((w) => w[0]).join('')}
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-foreground/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs uppercase tracking-[0.15em] text-background font-light border border-background/40 px-6 py-2">
                  View Case Study
                </span>
              </div>

              {/* Card info */}
              <div className="p-5">
                <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-light">
                  {project.category}
                </span>
                <h3 className="font-serif text-lg text-foreground font-light mt-1 mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground font-light leading-[1.7]">
                  {project.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-10">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground font-light hover:text-foreground transition-colors duration-200"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-label="Close"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Hero banner */}
        <div className={`h-64 md:h-80 bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-10`}>
          <span className="font-serif text-4xl md:text-5xl text-foreground/20 font-light tracking-[0.1em]">
            {project.title}
          </span>
        </div>

        {/* Meta */}
        <div className="mb-10">
          <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-light">
            {project.category}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground font-light mt-2 mb-4">
            {project.title}
          </h2>
          <p className="text-sm text-muted-foreground font-light leading-[1.8]">
            {project.desc}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          <CaseStudySection title="Problem Statement" content={project.problem} />
          <CaseStudySection title="Process" content={project.process} />
          <CaseStudySection title="Solution" content={project.solution} />

          {/* Outcomes */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-4">
              Outcomes
            </h3>
            <div className="border-t border-border pt-4 space-y-3">
              {Array.isArray(project.outcomes) &&
                project.outcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground font-light leading-[1.7]">
                      {outcome}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CaseStudySection({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-4">
        {title}
      </h3>
      <div className="border-t border-border pt-4">
        <p className="text-sm text-muted-foreground font-light leading-[1.8]">
          {content}
        </p>
      </div>
    </div>
  )
}
