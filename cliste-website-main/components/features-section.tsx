"use client"

import { useEffect, useRef, useState } from "react"

const features = [
  {
    title: "Cercul — Armonia",
    description:
      "Cercul este simbolul armoniei, al întregului și al legăturii cu Sinele Înalt. În neurografică, cercul reprezintă energia feminină, completarea și ciclicitatea. Prin el creezi un spațiu sigur interior.",
    icon: "○",
    color: "from-purple-500/20 to-purple-600/10",
    size: "medium",
  },
  {
    title: "Triunghiul — Direcția",
    description:
      "Triunghiul simbolizează energia masculină, acțiunea și claritatea intențiilor. Reprezintă capacitatea de a concentra energia spre un obiectiv precis și de a lua decizii ferme.",
    icon: "△",
    color: "from-amber-500/20 to-amber-600/10",
    size: "medium",
  },
  {
    title: "Pătratul — Stabilitatea",
    description:
      "Pătratul este fundamentul, structura și siguranța. Reprezintă stabilitatea materială și emoțională, bazele pe care construiești orice schimbare durabilă în viața ta.",
    icon: "□",
    color: "from-emerald-500/20 to-emerald-600/10",
    size: "medium",
  },
  {
    title: "Linia Neurografică — Conectarea",
    description:
      "Linia neurografică este elementul central al metodei — o linie continuă care schimbă direcția acolo unde nu te aștepți. Ea creează conexiuni neuronale noi, activează cortexul prefrontal și eliberează tensiunea. Este o formă de reprogramare blândă a creierului.",
    icon: "〰",
    color: "from-blue-500/20 to-blue-600/10",
    size: "medium",
  },
  {
    title: "Algoritmul de Eliberare (ASO)",
    description:
      "Algoritmul de Snytia Ogranicheniy — instrumentul fundamental creat de Pavel Piskarev. Prin 7 pași structurați, scoți la suprafață fricile și emoțiile somatizate în corp. Transformi limitările interioare — rușine, vină, frică de eșec — în resurse și energie pentru viață.",
    icon: "🔓",
    color: "from-rose-500/20 to-rose-600/10",
    size: "large",
  },
  {
    title: "Algoritmul de Lansare a Intențiilor",
    description:
      "Armonizezi conflictele interioare și modelezi realitatea pe care o dorești. Folosind principiile compoziției neurografice, creezi un câmp vizual în care intențiile tale capătă formă și putere. Începi să observi natural oportunități acolo unde înainte vedeai doar obstacole.",
    icon: "🎯",
    color: "from-cyan-500/20 to-cyan-600/10",
    size: "large",
  },
  {
    title: "Algoritmul de Contact",
    description:
      "Algoritmul dedicat comunicării și relațiilor. Lucrezi cu dinamica dintre tine și ceilalți — partener, familie, colegi — și transformi tensiunile relaționale în conexiuni armonioase, fără a fi nevoie de cuvinte sau explicații.",
    icon: "🤝",
    color: "from-violet-500/20 to-violet-600/10",
    size: "large",
  },
]

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="features" ref={sectionRef} className="relative z-10">
      <div className="bg-white rounded-t-[3rem] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div
            className={`text-center mb-12 sm:mb-20 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Ce Vei Învăța
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance mb-4 sm:mb-6">
              Alfabetul Neurografic și{" "}
              <span className="bg-gradient-to-r from-slate-600 to-slate-400 bg-clip-text text-transparent">
                Cei 3 Algoritmi de Bază
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto font-light leading-relaxed">
              Neurografica folosește un limbaj vizual format din <span className="font-semibold">4 forme-arhetipuri</span> — cerc, triunghi, pătrat și linia neurografică. Acestea sunt „literele" prin care comunici cu subconștientul. Pe parcursul cursului vei învăța <span className="font-semibold">3 algoritmi fundamentali</span> pentru transformarea limitărilor în resurse.
            </p>
          </div>

          {/* Elements grid - 4 columns */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {features.slice(0, 4).map((feature, index) => (
              <div
                key={index}
                className="group transition-all duration-1000"
                style={{
                  transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms",
                }}
              >
                <div className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 sm:p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200 hover:border-slate-300`}>
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Algorithms grid - 3 columns */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {features.slice(4).map((feature, index) => (
              <div
                key={index + 4}
                className="group transition-all duration-1000"
                style={{
                  transitionDelay: isVisible ? `${700 + index * 100}ms` : "0ms",
                }}
              >
                <div className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 sm:p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200 hover:border-slate-300`}>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
