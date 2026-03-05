"use client"

import { useState, useEffect } from "react"

export function GlassmorphismNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Alfabetul", href: "#elemente" },
    { label: "Algoritmi", href: "#algoritmi" },
    { label: "Cei 7 Pași", href: "#ai-team" },
    { label: "Testimoniale", href: "#testimonials" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.15_0.08_295)]/85 backdrop-blur-xl border-b border-rose-300/10 shadow-[0_1px_20px_rgba(196,149,106,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a
            href="#"
            className="flex-shrink-0 font-bold text-lg tracking-tight"
          >
            <span className="bg-gradient-to-r from-rose-200 via-amber-200 to-violet-300 bg-clip-text text-transparent">
              Neurografică
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/50 hover:text-rose-200 transition-colors duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}

            {/* Rose-gold CTA button */}
            <a
              href="#benefits"
              className="relative inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold text-slate-900 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-rose-400/20 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #f0b8b0 0%, #c8956a 50%, #c8a0d8 100%)",
              }}
            >
              <span className="relative z-10">Înscrie-te</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/70 hover:text-white p-2 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Deschide meniu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-5 border-t border-white/[0.07] mt-1">
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-rose-200 transition-colors text-sm font-medium px-2 py-2.5 rounded-lg hover:bg-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#benefits"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 w-fit inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold text-slate-900"
                style={{
                  background: "linear-gradient(135deg, #f0b8b0 0%, #c8956a 50%, #c8a0d8 100%)",
                }}
              >
                Înscrie-te
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
