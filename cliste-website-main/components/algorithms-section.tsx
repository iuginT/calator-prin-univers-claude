"use client"

import { useEffect, useRef, useState } from "react"

const algorithms = [
  {
    id: "eliberare",
    number: "01",
    title: "Algoritmul de Eliberare",
    accent: "ASO",
    description:
      "Instrumentul fundamental creat de Pavel Piskarev. Prin 7 pași structurați, scoți la suprafață fricile și emoțiile somatizate în corp — rușinea, vina, frica de eșec. Transformi limitările interioare în resurse și energie curată pentru viață.",
    steps: [
      "Stabilești Tema",
      "Catharsis",
      "Rotunjirea",
      "Integrarea câmpului",
      "Liniile câmpului",
      "Fixarea noii forme",
      "Reinterpretarea temei",
    ],
    outcome: "Eliberare de blocaje emoționale profunde",
  },
  {
    id: "intentie",
    number: "02",
    title: "Algoritmul de Intenție",
    accent: "INTENȚIE",
    description:
      "Odată câmpul curățat, programezi vizual starea dorită. Nu vizualizezi cu mintea — desenezi cu mâna. Creierul primește un impuls concret, iar subconștientul începe să lucreze pentru tine, 24 de ore din 24.",
    steps: [
      "Definești intenția",
      "Câmpul de stare",
      "Forma intenției",
      "Linia de conectare",
      "Amplificarea",
      "Ancorarea",
      "Activarea",
    ],
    outcome: "Claritate și direcție spre obiectiv",
  },
  {
    id: "contact",
    number: "03",
    title: "Algoritmul de Contact",
    accent: "CONTACT",
    description:
      "Lucrezi cu câmpul relațional dintre tine și o altă persoană — familie, partener, coleg. Tensiunile se dizolvă la nivel energetic, fără dialog sau confruntare. Instrumentul ideal pentru vindecarea relațiilor din viața ta.",
    steps: [
      "Identifici relația",
      "Câmpul de contact",
      "Punctele de tensiune",
      "Rotunjirea conflictului",
      "Construirea podului",
      "Armonizarea",
      "Integrarea",
    ],
    outcome: "Relații armonioase, energie eliberată",
  },
]

export function AlgorithmsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.05 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current) }
  }, [])

  return (
    <section id="algoritmi" ref={sectionRef} className="py-20 sm:py-32 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div
          className={`mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-white/30 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            Ce Vei Învăța
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Cei 3 Algoritmi
            </h2>
            <p className="text-white/30 text-sm max-w-xs sm:text-right leading-relaxed">
              Fiecare algoritm — un protocol complet de transformare cu marker și foaie.
            </p>
          </div>
        </div>

        {/* Algorithm chapters */}
        <div className="space-y-0">
          {algorithms.map((algo, i) => {
            const isOpen = expanded === algo.id

            return (
              <div
                key={algo.id}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 120 + 200}ms` }}
              >
                {/* Top divider */}
                <div className={`h-px bg-white/[0.08] transition-colors duration-300 ${isOpen ? "bg-white/10" : ""}`} />

                {/* Chapter header — clickable */}
                <button
                  onClick={() => setExpanded(isOpen ? null : algo.id)}
                  className="w-full text-left group py-6 sm:py-10 flex items-start gap-4 sm:gap-10 focus:outline-none"
                >
                  {/* Number */}
                  <span
                    className={`flex-shrink-0 font-mono text-xs font-bold transition-colors duration-300 mt-1.5 tracking-widest ${
                      isOpen ? "text-white/50" : "text-white/20"
                    }`}
                  >
                    {algo.number}
                  </span>

                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        {/* Accent label */}
                        <span
                          className={`text-[10px] font-semibold tracking-[0.2em] uppercase block mb-2 transition-colors duration-300 ${
                            isOpen ? "text-white/30" : "text-white/20"
                          }`}
                        >
                          {algo.accent}
                        </span>
                        {/* Title */}
                        <h3
                          className={`font-bold leading-tight transition-all duration-300 ${
                            isOpen
                              ? "text-white text-lg sm:text-2xl md:text-3xl"
                              : "text-white/60 text-base sm:text-xl md:text-2xl group-hover:text-white/90"
                          }`}
                        >
                          {algo.title}
                        </h3>
                      </div>

                      {/* Expand icon */}
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 mt-1 ${
                          isOpen
                            ? "border-white/20 bg-white/10 rotate-45"
                            : "border-white/10 bg-transparent group-hover:border-white/20"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className={`w-3 h-3 transition-colors duration-300 ${isOpen ? "text-white/80" : "text-white/30"}`}
                        >
                          <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    {/* Collapsed preview */}
                    {!isOpen && (
                      <p className="text-white/30 text-sm mt-2 line-clamp-1 group-hover:text-white/30 transition-colors duration-300">
                        {algo.outcome}
                      </p>
                    )}
                  </div>
                </button>

                {/* Expanded content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-8 pl-4 sm:pl-[calc(0.75rem+4rem)] pr-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                      {/* Description */}
                      <div>
                        <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-5">
                          {algo.description}
                        </p>
                        <p className="text-white/30 text-xs font-medium">
                          → {algo.outcome}
                        </p>
                      </div>

                      {/* Steps */}
                      <div>
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold mb-4">
                          Cei 7 pași
                        </p>
                        <ol className="space-y-2">
                          {algo.steps.map((step, j) => (
                            <li key={j} className="flex items-baseline gap-3 text-sm text-white/50">
                              <span className="text-[10px] text-white/20 font-mono flex-shrink-0 w-4 text-right">
                                {j + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Bottom border */}
          <div className="h-px bg-white/[0.08]" />
        </div>

        {/* Footer note */}
        <div
          className={`mt-10 sm:mt-12 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-white/20 text-xs">
            Fiecare algoritm poate fi practicat acasă, singur, cu un marker și o foaie albă.
          </p>
        </div>

      </div>
    </section>
  )
}
