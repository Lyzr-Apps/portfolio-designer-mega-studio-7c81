'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { BiSolidQuoteLeft } from 'react-icons/bi'

const TESTIMONIALS = [
  {
    text: 'Himangshu transformed our brand with his incredible design sense. His attention to detail and creative vision exceeded all expectations.',
    name: 'Sarah Chen',
    role: 'CEO, Artisan Brew',
  },
  {
    text: 'The dashboard he designed is both beautiful and functional. Our users love the intuitive layout and clean visualization.',
    name: 'Marcus Wright',
    role: 'CTO, EcoTrack',
  },
  {
    text: 'His attention to detail and user-first approach made all the difference. The redesign led to a 40% increase in engagement.',
    name: 'Priya Patel',
    role: 'PM, MindfulMe',
  },
  {
    text: 'Working with Himangshu was a seamless experience. He truly understands how to translate business goals into elegant design.',
    name: 'Alex Rivera',
    role: 'Founder, CityPulse',
  },
]

export default function TestimonialsSection() {
  const [visible, setVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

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

  const goTo = useCallback((index: number) => {
    setCurrentIndex(index)
  }, [])

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  // Auto-advance
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const testimonial = TESTIMONIALS[currentIndex]

  return (
    <section id="testimonials" className="py-24 md:py-32 px-6 lg:px-8 bg-secondary/30">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            What Clients Say
          </h2>
          <div className="w-12 h-px bg-primary mt-4 mx-auto" />
        </div>

        {/* Testimonial display */}
        <div className="relative">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-12 p-2 text-muted-foreground hover:text-foreground transition-colors duration-200 z-10"
            aria-label="Previous testimonial"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-12 p-2 text-muted-foreground hover:text-foreground transition-colors duration-200 z-10"
            aria-label="Next testimonial"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          {/* Card */}
          <div className="text-center px-8 md:px-16 py-12 bg-card border border-border">
            <BiSolidQuoteLeft className="w-8 h-8 text-primary/40 mx-auto mb-6" />

            <p className="font-serif text-lg md:text-xl text-foreground font-light leading-[1.8] italic mb-8">
              {testimonial?.text ?? ''}
            </p>

            <div>
              <p className="text-sm text-foreground font-normal tracking-[0.05em]">
                {testimonial?.name ?? ''}
              </p>
              <p className="text-xs text-muted-foreground font-light tracking-[0.1em] uppercase mt-1">
                {testimonial?.role ?? ''}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2 h-2 transition-all duration-300 ${i === currentIndex ? 'bg-primary w-6' : 'bg-border hover:bg-muted-foreground'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
