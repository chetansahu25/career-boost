"use client"

import { useState } from "react"

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">CareerBoost</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm hover:text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-sm hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#faqs" className="text-sm hover:text-primary transition-colors">
              FAQs
            </a>
          </div>

          {/* Theme Toggle & CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <img src="/moon.png" alt="Moon" className="w-5 "/>
              ) : (
                <img src="/sun.png" alt="sun" className="w-5" />
              )}
            </button>
            <button className="hidden sm:block px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#features" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Features
            </a>
            <a href="#how-it-works" className="block px-4 py-2 hover:bg-muted rounded-lg">
              How It Works
            </a>
            <a href="#pricing" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Pricing
            </a>
            <a href="#faqs" className="block px-4 py-2 hover:bg-muted rounded-lg">
              FAQs
            </a>
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
