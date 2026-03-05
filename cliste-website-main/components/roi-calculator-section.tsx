"use client"

import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    title: "Eliberare Emoțională",
    description: "Scoți la suprafață și transformi fricile, rușinea, vina, frica de eșec — toate emoțiile somatizate în corp. Corpul se relaxează, mintea se limpezește.",
    icon: "✦",
  },
  {
    title: "Claritate și Direcție",
    description: "Încetezi să te simți pierdută printre opțiuni. Algoritmii neurografici îți activează intuiția și îți arată exact ce vrei și ce ai de făcut.",
    icon: "◈",
  },
  {
    title: "Acces la Starea de Flow",
    description: "Neurografica te introduce rapid în starea de flux — acel moment în care ești complet prezentă, plină de energie și totul curge natural.",
    icon: "◉",
  },
  {
    title: "Relații Armonioase",
    description: "Prin Algoritmul de Contact, lucrezi cu dinamica relațiilor tale. Tensiunile se dizolvă fără conversații grele — direct la nivel energetic.",
    icon: "❋",
  },
  {
    title: "Încredere în Tine",
    description: "Cu fiecare desen, descoperi că ai resurse pe care nu le știai. Devii autoarea propriei vieți — nu mai aștepți validare din exterior.",
    icon: "✧",
  },
  {
    title: "Un Instrument pe Viață",
    description: "Odată ce înveți bazele neurograficii, poți folosi metoda oricând — singură, acasă, cu un marker și o foaie. E instrumentul tău permanent de transformare.",
    icon: "◆",
  },
]

export function ROICalculatorSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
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
    <section id="benefits" ref={sectionRef} className="py-16 sm:py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-white/60 rounded-full mr-2 animate-pulse"></span>
            Ce Primești
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4 sm:mb-6">
            Cum Îți Va Schimba Viața{" "}
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Neurografica
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-light leading-relaxed">
            Neurografica nu este doar o practică de desenat — este un instrument puternic de auto-transformare, bazat pe știința neuronală și pe peste 10 ani de cercetare.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group transition-all duration-500"
              style={{ transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms" }}
            >
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 h-full hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote from Piskarev */}
        <div
          className={`mt-12 text-center transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <blockquote className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 max-w-3xl mx-auto">
            <p className="text-lg sm:text-xl text-white/90 italic font-light leading-relaxed mb-4">
              „Neurografica este un instrument care ajută fiecare om să găsească răspunsul la una dintre întrebările fundamentale ale vieții: cum să obții acea libertate deplină de care ai nevoie."
            </p>
            <footer className="text-white/60 text-sm">
              — Pavel Piskarev, creatorul Neurograficii
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
