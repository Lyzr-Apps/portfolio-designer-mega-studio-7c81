'use client'

import React from 'react'

export default function FooterSection() {
  return (
    <footer className="py-12 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-serif text-lg font-light tracking-[0.1em] text-foreground mb-3">
          Himangshu Mushahary
        </p>
        <p className="text-xs text-muted-foreground font-light tracking-[0.1em]">
          &copy; {new Date().getFullYear()} All rights reserved. Designed with purpose.
        </p>
      </div>
    </footer>
  )
}
