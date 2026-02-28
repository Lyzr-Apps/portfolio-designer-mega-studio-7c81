'use client'

import React, { useEffect, useRef, useState } from 'react'

const STATS = [
  { number: '5+', label: 'Years Experience' },
  { number: '50+', label: 'Projects' },
  { number: '30+', label: 'Happy Clients' },
]

export default function AboutSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-24 md:py-32 px-6 lg:px-8 bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            About
          </h2>
          <div className="w-12 h-px bg-primary mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Image placeholder */}
          <div className="flex justify-center">
            <div className="w-72 h-80 md:w-80 md:h-96 bg-secondary border border-border flex items-center justify-center">
              <span className="font-serif text-5xl text-muted-foreground font-light tracking-[0.1em]">
                HM
              </span>
            </div>
          </div>

          {/* Right: Bio */}
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground font-light leading-[1.8] tracking-wide">
              Hello, I am Himangshu Mushahary, a UI/UX designer based in New Delhi, India, with a deep passion for creating elegant, user-centered digital experiences. With over five years of experience spanning web design, branding, and visual identity, I believe that great design lives at the intersection of beauty and function.
            </p>
            <p className="text-sm text-muted-foreground font-light leading-[1.8] tracking-wide">
              My approach is rooted in meticulous research, thoughtful ideation, and a commitment to simplicity. Every project begins with understanding the people who will use it and the story it needs to tell. I strive to craft interfaces that feel intuitive, purposeful, and refined -- designs that not only look exceptional but elevate the entire user journey.
            </p>
            <p className="text-sm text-muted-foreground font-light leading-[1.8] tracking-wide">
              When I am not designing, you will find me exploring typography, experimenting with motion design, or seeking inspiration from architecture and nature.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <span className="font-serif text-3xl md:text-4xl text-foreground font-light">
                    {stat.number}
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-light mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
