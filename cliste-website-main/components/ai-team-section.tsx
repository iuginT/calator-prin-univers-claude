"use client"

import { useState, useEffect, useRef } from "react"

const steps = [
  {
    number: "01",
    title: "Stabilești Tema",
    description: "Alegi o situație, o emoție sau o limitare pe care vrei să o transformi. Poți lucra cu orice: frici, relații, bani, sănătate, scopuri de viață. Formulezi intenția sinceră.",
    detail: "Conform Piramidei Conștiinței a lui Piskarev, fiecare limitare are rădăcini pe diferite niveluri ale psihicului — de la conștientul actual până la inconștientul colectiv.",
  },
  {
    number: "02",
    title: "Catharsis — Descărcarea",
    description: "Cu markerul pe foaie, eliberezi tot ce simți. Fără control, fără frumusețe — doar haos curat. Trasezi linii neurografice rapide care exprimă starea ta emoțională.",
    detail: "Acest pas activează procesul de eliberare a energiei blocate. Corpul se descarcă prin mișcarea mâinii, iar subconștientul începe să comunice.",
  },
  {
    number: "03",
    title: "Rotunjirea — Principiul Piskarev",
    description: "Rotunjești fiecare colț ascuțit unde liniile se intersectează. Acest gest simplu transformă conflictul în armonie, agresivitatea în pace. E pasul care creează conexiuni neuronale noi.",
    detail: "Principiul lui Piskarev: rotunjirea colțurilor ascuțite simbolizează și provoacă transformarea minusurilor interioare în plusuri — a limitărilor în resurse.",
  },
  {
    number: "04",
    title: "Integrare — Figură și Fond",
    description: "Lucrezi cu relația dintre figurile din desen și fundalul lor. Integrezi toate elementele într-un tot armonios, conectând tema personală cu un context mai larg.",
    detail: "La acest nivel ieși din perspectiva personală și intri în cea arhetipală — spiritul se eliberează de identificarea cu problema.",
  },
  {
    number: "05",
    title: "Liniile Câmpului",
    description: "Trasezi linii care conectează toate elementele desenului cu marginile foii. Simți cum dispare separarea dintre „eu” și „situație”, totul devine un câmp unitar.",
    detail: "Sincronizarea câmpului: când se schimbă un element al câmpului, se schimbă tot câmpul. Aceasta este baza prin care neurografica influențează realitatea.",
  },
  {
    number: "06",
    title: "Fixarea Noii Forme",
    description: "Definești noua viziune, noua stare la care ai ajuns. Colorezi, accentuezi ce e important. Fixezi forma de viață pe care o alegi conștient.",
    detail: "Fiecare culoare adaugă un nivel de integrare. Nu contează densitatea culorii — contează procesul de a uni straturile interioare.",
  },
  {
    number: "07",
    title: "Reinterpretarea Temei",
    description: "Revii la tema inițială și observi cum s-a schimbat percepția ta. Emoția s-a transformat. Ai acces la energie nouă, la perspective noi, la soluții pe care nu le vedeai înainte.",
    detail: "Ultimul și primul pas sunt în aceeași dimensiune — a ființei naturale. Dar acum ești pe un nou nivel de înțelegere.",
  },
]

type StepState = "future" | "active" | "done"

export function AITeamSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepRefs = useRef<(HTMLDivElement | null)[]>(Array(steps.length).fill(null))
  const [stepStates, setStepStates] = useState<StepState[]>(Array(steps.length).fill("future"))
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!headerRef.current) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHeaderVisible(true) },
      { threshold: 0.2 }
    )
    obs.observe(headerRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const compute = () => {
      const vh = window.innerHeight
      setStepStates(
        stepRefs.current.map((ref): StepState => {
          if (!ref) return "future"
          const rect = ref.getBoundingClientRect()
          // Card has scrolled above the fold
          if (rect.bottom < 60) return "done"
          // Card's top has crossed the activation line
          if (rect.top < vh * 0.58) return "active"
          // Card is below activation line but visible or upcoming
          return "future"
        })
      )
    }
    compute()
    window.addEventListener("scroll", compute, { passive: true })
    window.addEventListener("resize", compute, { passive: true })
    return () => {
      window.removeEventListener("scroll", compute)
      window.removeEventListener("resize", compute)
    }
  }, [])

  return (
    <section id="ai-team" ref={sectionRef} className="relative z-10">
      <div className="bg-white rounded-b-[3rem] pt-14 sm:pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">

          {/* Header */}
          <div ref={headerRef} className="text-center mb-12 sm:mb-16">
            <div
              className={`inline-flex items-center px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-semibold tracking-widest uppercase mb-6 transition-all duration-1000 ${
                headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Algoritmul de Eliberare — Pas cu Pas
            </div>
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4 transition-all duration-1000 delay-200 ${
                headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Cei 7 Pași ai{" "}
              <span className="bg-gradient-to-r from-slate-700 to-slate-400 bg-clip-text text-transparent">
                Algoritmului Piskarev
              </span>
            </h2>
            <p
              className={`text-slate-500 max-w-xl mx-auto font-light leading-relaxed text-sm sm:text-base transition-all duration-1000 delay-400 ${
                headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Algoritmul parcurge toate nivelurile Piramidei Conștiinței — de la suprafața emoțiilor până la energia profundă a Sinelui.
            </p>
          </div>

          {/* Steps — all rendered, states control appearance */}
          <div className="space-y-2">
            {steps.map((step, index) => {
              const state = stepStates[index]

              return (
                <div
                  key={index}
                  ref={(el) => { stepRefs.current[index] = el }}
                  className={[
                    "rounded-2xl border overflow-hidden transition-all duration-600 ease-out",
                    state === "active" &&
                      "border-slate-200 bg-white shadow-md shadow-slate-100/80",
                    state === "future" &&
                      "border-slate-100 bg-white/70",
                    state === "done" &&
                      "border-slate-100/60 bg-slate-50/30",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{
                    opacity: state === "done" ? 0.45 : state === "future" ? 0.65 : 1,
                    transform: state === "future" ? "translateY(6px)" : "translateY(0px)",
                    transition: "all 0.65s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {/* Title bar — visible in all states */}
                  <div
                    style={{
                      transition: "padding 0.5s ease",
                      padding: state === "done"
                        ? "10px 28px"
                        : state === "active"
                        ? "22px 28px"
                        : "16px 28px",
                    }}
                    className="flex items-center gap-3"
                  >
                    {/* Number */}
                    <span
                      className="font-mono font-bold tracking-[0.18em] flex-shrink-0 transition-all duration-500"
                      style={{
                        fontSize: state === "done" ? "10px" : "11px",
                        color: state === "done" ? "#cbd5e1" : state === "active" ? "#94a3b8" : "#c8d3de",
                      }}
                    >
                      {step.number}
                    </span>

                    {/* Divider line */}
                    <div
                      className="h-px flex-shrink-0 bg-slate-200 transition-all duration-500"
                      style={{ width: state === "done" ? "10px" : "18px", opacity: state === "done" ? 0.4 : 1 }}
                    />

                    {/* Title */}
                    <h3
                      className="leading-snug transition-all duration-500"
                      style={{
                        fontSize: state === "done" ? "11px" : state === "active" ? undefined : "13px",
                        fontWeight: state === "active" ? 600 : 400,
                        color: state === "done" ? "#c8d3de" : state === "active" ? "#1e293b" : "#94a3b8",
                        letterSpacing: state === "active" ? undefined : "0.01em",
                      }}
                      // Tailwind fallback for active font-size
                      {...(state === "active" ? { className: "leading-snug transition-all duration-500 text-base sm:text-xl font-semibold text-slate-800" } : {})}
                    >
                      {step.title}
                    </h3>

                    {state === "done" && (
                      <span className="ml-auto text-slate-200 text-[10px] flex-shrink-0">✓</span>
                    )}
                  </div>

                  {/* Expandable content */}
                  <div
                    className="overflow-hidden"
                    style={{
                      maxHeight: state === "active" ? "440px" : "0px",
                      transition: "max-height 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    <div className="px-7 pb-7 pt-0">
                      <p className="text-slate-500 leading-relaxed mb-4 text-sm sm:text-base">
                        {step.description}
                      </p>
                      <blockquote className="text-slate-400 text-xs sm:text-sm leading-relaxed italic border-l-2 border-slate-200 pl-4">
                        {step.detail}
                      </blockquote>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
