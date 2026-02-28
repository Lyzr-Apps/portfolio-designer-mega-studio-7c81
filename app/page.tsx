'use client'

import React from 'react'
import Navbar from './sections/Navbar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProcessSection from './sections/ProcessSection'
import ProjectsSection from './sections/ProjectsSection'
import TestimonialsSection from './sections/TestimonialsSection'
import SkillsSection from './sections/SkillsSection'
import ContactSection from './sections/ContactSection'
import ChatWidget from './sections/ChatWidget'
import FooterSection from './sections/FooterSection'

/* ------------------------------------------------------------------ */
/*  ErrorBoundary                                                      */
/* ------------------------------------------------------------------ */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

/* ------------------------------------------------------------------ */
/*  Theme variables                                                    */
/* ------------------------------------------------------------------ */
const THEME_VARS: React.CSSProperties & Record<string, string> = {
  '--background': '0 0% 99%',
  '--foreground': '30 5% 15%',
  '--card': '0 0% 100%',
  '--card-foreground': '30 5% 15%',
  '--primary': '40 30% 45%',
  '--primary-foreground': '0 0% 100%',
  '--secondary': '30 10% 95%',
  '--secondary-foreground': '30 5% 20%',
  '--muted': '30 8% 92%',
  '--muted-foreground': '30 5% 50%',
  '--accent': '40 40% 50%',
  '--accent-foreground': '0 0% 100%',
  '--border': '30 10% 88%',
  '--input': '30 8% 82%',
  '--ring': '40 30% 45%',
  '--radius': '0rem',
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Page() {
  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground scroll-smooth">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <ProjectsSection />
        <TestimonialsSection />
        <SkillsSection />
        <ContactSection />
        <FooterSection />
        <ChatWidget />
      </div>
    </ErrorBoundary>
  )
}
