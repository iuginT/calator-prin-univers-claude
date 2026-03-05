"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "problem",      number: "01", title: "Povestea Mea" },
  { id: "elemente",     number: "02", title: "Alfabetul" },
  { id: "algoritmi",    number: "03", title: "Algoritmi" },
  { id: "ai-team",      number: "04", title: "Cei 7 Pași" },
  { id: "testimonials", number: "05", title: "Testimoniale" },
  { id: "benefits",     number: "06", title: "Beneficii" },
]

export function ScrollIndicator() {
  const [active, setActive] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Show indicator only after hero section passes
    const heroObserver = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.3 }
    )
    const hero = document.querySelector("section")
    if (hero) heroObserver.observe(hero)

    // Track active section
    const observers: IntersectionObserver[] = []
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => {
      heroObserver.disconnect()
      observers.forEach(o => o.disconnect())
    }
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div
      className={`fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-5 transition-all duration-700 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
      }`}
    >
      {sections.map(({ id, number, title }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            {/* Active line */}
            <div
              className={`h-px transition-all duration-500 ${
                isActive ? "w-6 bg-white/70" : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/40"
              }`}
            />

            {/* Number */}
            <span
              className={`font-mono text-xs font-bold tracking-widest transition-colors duration-300 ${
                isActive ? "text-white/80" : "text-white/25 group-hover:text-white/50"
              }`}
            >
              {number}
            </span>

            {/* Title — only visible when active or on hover */}
            <span
              className={`text-xs font-medium tracking-wide transition-all duration-500 overflow-hidden whitespace-nowrap ${
                isActive
                  ? "max-w-[100px] opacity-100 text-white/70"
                  : "max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-60 group-hover:text-white/50"
              }`}
            >
              {title}
            </span>
          </button>
        )
      })}
    </div>
  )
}
