"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const CheckCircle = () => (
  <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const ArrowRight = () => (
  <svg
    className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

export function ProblemSolutionSection() {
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
    <section id="problem" ref={sectionRef} className="py-16 sm:py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-muted border border-border text-foreground text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-white/60 rounded-full mr-2 animate-pulse"></span>
            Povestea Mea
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4 sm:mb-6">
            Cum a Venit Neurografica <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">în Viața Mea</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/90 max-w-4xl mx-auto font-light leading-relaxed">
            Când am descoperit neurografica acum peste 3 ani, eram într-un punct în care aproape toate ariile din viața mea erau pe minus. Nu-mi plăcea ce făceam, voiam să lucrez cu oamenii, dar mă simțeam pierdută în zecile de cursuri și informații acumulate.
          </p>
        </div>

        {/* Main Problem/Solution Cards */}
        <div
          className={`grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-20 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Before Card */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 h-full hover:bg-white/10 transition-all duration-500">
              <h3 className="text-xl sm:text-2xl font-bold text-white/90 mb-6">Înainte de Neurografică</h3>

              <div className="space-y-4 text-white/80 text-sm sm:text-base leading-relaxed">
                <p>
                  <span className="text-white font-semibold">Nu reușeam să fac constant bani din pasiunea mea.</span> Aveam 2 ani de căutare continuă — cursuri, mentorate, terapii — și nimic nu se schimba prea mult.
                </p>
                <p>
                  Parcă indiferent de câte învățam, <span className="text-white font-semibold">băteam pasul pe loc.</span> Limitările din subconștient mă țineau blocată.
                </p>
                <p>
                  <span className="text-white font-semibold">Mă simțeam singură și pierdută.</span> Nu aveam curajul să renunț la ce nu îmi mai aducea satisfacție, pentru că nu vedeam alternativa.
                </p>
                <p>
                  Mă îngrășam, chiar dacă petreceam zilnic 2-3 ore la sală. <span className="text-white font-semibold">Corpul reflecta starea interioară.</span>
                </p>
              </div>
            </div>
          </div>

          {/* After Card */}
          <div className="group">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 h-full hover:bg-white/15 transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-green-500/30">
                  <CheckCircle />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-green-400">Transformarea prin Neurografică</h3>
              </div>

              <div className="space-y-4 text-white/90 text-sm sm:text-base leading-relaxed">
                <p>
                  După o lună de lucru continuu și corect prin Neurografică, <span className="text-white font-semibold">am început să mă simt altfel</span>, să iau decizii de care îmi era frică. Să reușesc.
                </p>
                <p>
                  <span className="text-white font-semibold">Am devenit Instructor în Neurografică și Coaching Estetic</span>, am ghidat peste 130 de oameni — în cursuri, mentorate, ședințe individuale și evenimente offline.
                </p>
                <p className="text-lg font-semibold text-green-400">
                  L-am cunoscut pe creatorul metodei, Pavel Piskarev, în Retreat-urile de 5-7 zile, unde am avut onoarea să desenez și învăț alături de el.
                </p>
                <p className="text-xl font-bold text-white">
                  Acum ajut și pe alții să <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">își transforme realitatea prin desen.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className={`text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 text-balance">
            E Pentru Tine Cursul de Neurografică?
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-white/80 mb-6 sm:mb-8 max-w-3xl mx-auto font-light leading-relaxed">
            <span className="font-semibold">Simți că ești blocată. Vrei mai mult de la viața ta.</span> Ai dorințe clare, dar ceva din interior te oprește — frici, îndoieli, limitări pe care nu le poți explica logic. Neurografica este cheia care deschide aceste lacăte interioare.
          </p>
          <Button
            size="lg"
            className="bg-white text-black rounded-full px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium transition-all duration-300 hover:bg-gray-50 hover:scale-105 hover:shadow-lg group cursor-pointer"
          >
            Înscrie-te pe Lista de Așteptare
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  )
}
