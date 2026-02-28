'use client'

import React, { useEffect, useRef, useState } from 'react'
import { FiMail, FiMapPin } from 'react-icons/fi'
import { FaBehance, FaDribbble, FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

const SUBJECTS = ['General Inquiry', 'Project Collaboration', 'Job Opportunity', 'Other']

const SOCIALS = [
  { icon: FaBehance, label: 'Behance', href: '#' },
  { icon: FaDribbble, label: 'Dribbble', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaGithub, label: 'GitHub', href: '#' },
]

export default function ContactSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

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

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address'
    if (!formData.subject) newErrors.subject = 'Please select a subject'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 px-6 lg:px-8 bg-secondary/30">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Section title */}
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.05em] text-foreground">
            Let&apos;s Work Together
          </h2>
          <div className="w-12 h-px bg-primary mt-4 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left: Contact form */}
          <div>
            {submitted ? (
              <div className="bg-card border border-border p-10 text-center">
                <h3 className="font-serif text-xl text-foreground font-light mb-3">
                  Thank you
                </h3>
                <p className="text-sm text-muted-foreground font-light leading-[1.8]">
                  Your message has been received. I will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs uppercase tracking-[0.15em] text-primary font-light hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-light">
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className="mt-2 bg-card border-border text-foreground text-sm font-light rounded-none"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1 font-light">{errors.name}</p>}
                </div>

                <div>
                  <Label htmlFor="email" className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-light">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className="mt-2 bg-card border-border text-foreground text-sm font-light rounded-none"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-light">{errors.email}</p>}
                </div>

                <div>
                  <Label htmlFor="subject" className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-light">
                    Subject
                  </Label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    className="mt-2 w-full bg-card border border-border text-foreground text-sm font-light px-3 py-2 focus:outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="">Select a subject</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1 font-light">{errors.subject}</p>}
                </div>

                <div>
                  <Label htmlFor="message" className="text-xs uppercase tracking-[0.12em] text-muted-foreground font-light">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="mt-2 bg-card border-border text-foreground text-sm font-light rounded-none min-h-[140px]"
                    placeholder="Tell me about your project..."
                    rows={6}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1 font-light">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-primary-foreground text-xs uppercase tracking-[0.15em] font-light transition-opacity duration-200 hover:opacity-90"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right: Info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FiMail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">
                    hello@himangshumushahary.com
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <FiMapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">
                    New Delhi, India
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-6">
                Social
              </h3>
              <div className="flex gap-4">
                {SOCIALS.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground transition-all duration-200 hover:border-primary hover:text-primary"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.15em] text-foreground font-normal mb-4">
                Availability
              </h3>
              <p className="text-sm text-muted-foreground font-light leading-[1.8]">
                Currently available for freelance projects and full-time opportunities. I typically respond within 24 hours.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-xs text-muted-foreground font-light uppercase tracking-[0.1em]">
                  Available for work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
