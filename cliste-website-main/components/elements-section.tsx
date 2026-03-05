"use client"

import { useEffect, useRef, useState } from "react"

const elements = [
  {
    number: "01",
    symbol: "○",
    title: "Cercul",
    subtitle: "Armonia & Totalitatea",
    description:
      "Cercul poartă energia feminină — completarea, ciclicitatea, legătura cu Sinele Înalt. În Piramida Conștiinței a lui Piskarev, cercul creează câmpul de siguranță în care transformarea devine posibilă. Prin cerc, conflictul interior se transformă în pace.",
    aside: "Energie · Feminină · Totalitate",
  },
  {
    number: "02",
    symbol: "△",
    title: "Triunghiul",
    subtitle: "Direcția & Acțiunea",
    description:
      "Triunghiul simbolizează energia masculină, curajul de a acționa și claritatea intențiilor. Concentrează energia difuză spre un singur punct, activând capacitatea de decizie. Este forma care transformă visul în intenție concretă.",
    aside: "Energie · Masculină · Direcție",
  },
  {
    number: "03",
    symbol: "□",
    title: "Pătratul",
    subtitle: "Stabilitatea & Fundament",
    description:
      "Pătratul este baza materială și emoțională a oricărei schimbări. Reprezintă structura, siguranța și construcția treptată. Fără fundamente solide, nicio transformare nu devine durabilă. Prin pătrat, ancorezi noua ta realitate în concret.",
    aside: "Materie · Structură · Fundament",
  },
  {
    number: "04",
    symbol: "〰",
    title: "Linia Neurografică",
    subtitle: "Conexiunea & Transformarea",
    description:
      "Elementul central al metodei. O linie continuă care schimbă direcția acolo unde nu te aștepți — aceasta este esența neurograficii. Activează cortexul prefrontal, creează conexiuni neuronale noi și eliberează tensiunea somatizată în corp. Nu este desen spontan — este desen conștient.",
    aside: "Neuro · Plasticititate · Conexiune",
  },
]

export function ElementsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)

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
    <section id="elemente" ref={sectionRef} className="py-20 sm:py-32 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">

        {/* Header — minimal, left-aligned */}
        <div
          className={`mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-white/30 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            Alfabetul Neurografic
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Cele 4 Forme Arhetipale
          </h2>
        </div>

        {/* Element list — horizontal strip layout */}
        <div className="space-y-0">
          {elements.map((el, i) => (
            <div
              key={el.number}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              {/* Top border line */}
              <div
                className={`h-px w-full transition-all duration-500 ${
                  hovered === i ? "bg-white/10" : "bg-white/[0.07]"
                }`}
              />

              {/* Row content */}
              <div className={`grid grid-cols-12 gap-6 py-8 sm:py-10 transition-all duration-300 ${
                hovered === i ? "" : ""
              }`}>

                {/* Number */}
                <div className="col-span-1 flex items-start pt-1">
                  <span className={`text-xs font-mono font-semibold transition-colors duration-300 ${
                    hovered === i ? "text-white/60" : "text-white/20"
                  }`}>
                    {el.number}
                  </span>
                </div>

                {/* Symbol — large, centered */}
                <div className="col-span-2 flex items-center justify-start sm:justify-center">
                  <span
                    className={`font-thin select-none transition-all duration-500 leading-none ${
                      hovered === i
                        ? "text-white text-4xl sm:text-5xl md:text-6xl"
                        : "text-white/30 text-4xl sm:text-5xl"
                    }`}
                    style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.02em" }}
                  >
                    {el.symbol}
                  </span>
                </div>

                {/* Title block */}
                <div className="col-span-9 sm:col-span-3 flex flex-col justify-center pl-0 sm:pl-2">
                  <h3
                    className={`font-bold transition-colors duration-300 leading-tight ${
                      hovered === i ? "text-white text-xl sm:text-2xl" : "text-white/70 text-lg sm:text-xl"
                    }`}
                  >
                    {el.title}
                  </h3>
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      hovered === i ? "text-white/50" : "text-white/30"
                    }`}
                  >
                    {el.subtitle}
                  </p>
                </div>

                {/* Description */}
                <div className="col-span-12 sm:col-span-5 flex items-center">
                  <p
                    className={`text-sm leading-relaxed transition-all duration-500 ${
                      hovered === i ? "text-white/70" : "text-white/30"
                    }`}
                  >
                    {el.description}
                  </p>
                </div>

                {/* Aside — right */}
                <div className="hidden sm:flex col-span-1 flex-col justify-center items-end">
                  <p
                    className={`text-[10px] text-right leading-relaxed transition-colors duration-300 ${
                      hovered === i ? "text-white/30" : "text-white/10"
                    }`}
                    style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)", letterSpacing: "0.1em" }}
                  >
                    {el.aside}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Bottom border line */}
          <div className="h-px w-full bg-white/[0.07]" />
        </div>

        {/* Footer note */}
        <div
          className={`mt-10 sm:mt-12 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-white/20 text-xs leading-relaxed max-w-md">
            „Formele sunt limbajul prin care inconștientul comunică cu conștientul." — Pavel Piskarev
          </p>
        </div>

      </div>
    </section>
  )
}
