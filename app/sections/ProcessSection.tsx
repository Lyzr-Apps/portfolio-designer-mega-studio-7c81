'use client'

import React, { useEffect, useRef, useState } from 'react'
import { FiSearch, FiEdit3, FiLayers, FiCheckCircle, FiSend } from 'react-icons/fi'

const STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Understanding your goals, audience, and competitive landscape through thorough research.',
    icon: FiSearch,
  },
  {
    num: '02',
    title: 'Ideation',
    desc: 'Exploring creative directions with sketches, wireframes, and concept development.',
    icon: FiEdit3,
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Crafting high-fidelity visuals with meticulous attention to detail and brand alignment.',
    icon: FiLayers,
  },
  {
    num: '04',
    title: 'Test',
    desc: 'Validating designs through usability testing, feedback loops, and iterative refinement.',
    icon: FiCheckCircle,
  },
  {
    num: '05',
    title: 'Deliver',
    desc: 'Handing off polished, production-ready assets with full documentation and support.',
    icon: FiSend,
  },
]

export default function ProcessSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" className="py-24 md:py-32 px-6 lg:px-8 bg-secondary/30">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            Design Process
          </h2>
          <div className="w-12 h-px bg-primary mt-4 mx-auto" />
        </div>

        {/* Desktop: horizontal steps with connecting line */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-[10%] right-[10%] h-px bg-border" />

          <div className="grid grid-cols-5 gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.num}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step circle */}
                  <div className="w-24 h-24 bg-card border border-border flex items-center justify-center mb-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md z-10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Step number */}
                  <span className="font-serif text-2xl text-foreground font-light mb-2">
                    {step.num}
                  </span>

                  {/* Title */}
                  <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground font-light leading-[1.7] max-w-[180px]">
                    {step.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile: vertical steps */}
        <div className="md:hidden relative">
          {/* Connecting line on left */}
          <div className="absolute top-0 bottom-0 left-5 w-px bg-border" />

          <div className="space-y-10">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.num} className="flex gap-6 items-start pl-2">
                  <div className="w-8 h-8 bg-card border border-border flex items-center justify-center flex-shrink-0 z-10 mt-1">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <span className="font-serif text-lg text-foreground font-light">
                      {step.num}
                    </span>
                    <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-light leading-[1.7]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
