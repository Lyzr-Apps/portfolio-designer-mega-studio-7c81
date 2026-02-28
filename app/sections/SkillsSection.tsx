'use client'

import React, { useEffect, useRef, useState } from 'react'

const SKILL_CATEGORIES = [
  {
    title: 'Design Tools',
    skills: ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'Sketch', 'InVision', 'After Effects'],
  },
  {
    title: 'Specializations',
    skills: [
      'UI Design',
      'UX Research',
      'Wireframing',
      'Prototyping',
      'Design Systems',
      'Typography',
      'Color Theory',
      'Responsive Design',
      'Accessibility',
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      'Communication',
      'Problem Solving',
      'Team Collaboration',
      'Time Management',
      'Attention to Detail',
      'Client Relations',
    ],
  },
]

export default function SkillsSection() {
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
    <section id="skills" className="py-24 md:py-32 px-6 lg:px-8 bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            Skills & Expertise
          </h2>
          <div className="w-12 h-px bg-primary mt-4" />
        </div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title}>
              <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs text-muted-foreground font-light px-4 py-2 border border-border transition-all duration-200 hover:border-primary hover:text-primary cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
