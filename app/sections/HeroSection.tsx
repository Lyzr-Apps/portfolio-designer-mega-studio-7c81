'use client'

import React, { useEffect, useState } from 'react'

export default function HeroSection() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Decorative geometric elements */}
      <div className="absolute top-24 left-12 w-48 h-48 border border-border/40 rounded-full opacity-30" />
      <div className="absolute bottom-32 right-16 w-32 h-32 border border-border/40 rounded-full opacity-20" />
      <div className="absolute top-1/3 right-24 w-px h-40 bg-border/40 opacity-30" />
      <div className="absolute bottom-1/4 left-20 w-24 h-px bg-primary/20" />
      <div className="absolute top-20 right-1/3 w-2 h-2 bg-primary/30 rounded-full" />

      <div
        className={`text-center px-6 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Small pre-heading */}
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-light mb-6">
          Portfolio
        </p>

        {/* Main heading */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[0.05em] text-foreground leading-tight mb-4">
          Himangshu
          <br />
          Mushahary
        </h1>

        {/* Subtitle */}
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-light mt-6 mb-8">
          UI / UX Designer
        </p>

        {/* Specialization tags */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {['Web Design', 'Logo Design', 'Graphic Design', 'SVG'].map((tag, i) => (
            <React.Fragment key={tag}>
              {i > 0 && <span className="text-border text-xs">&#183;</span>}
              <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground font-light">
                {tag}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('projects')}
            className="px-8 py-3 bg-primary text-primary-foreground text-xs uppercase tracking-[0.15em] font-light transition-opacity duration-200 hover:opacity-90"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="px-8 py-3 border border-foreground text-foreground text-xs uppercase tracking-[0.15em] font-light transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-light">Scroll</span>
        <div className="w-px h-8 bg-border" />
      </div>
    </section>
  )
}
