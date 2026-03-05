"use client"

import { useEffect, useRef } from "react"
import { TestimonialsColumn } from "@/components/ui/testimonials-column"

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-element")
            elements.forEach((element, index) => {
              setTimeout(() => {
                element.classList.add("animate-fade-in-up")
              }, index * 300)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      text: "Neurografica mi-a dat curajul să fac schimbări pe care le amânam de ani de zile. După primele sesiuni cu Mădălina, am simțit o ușurare pe care nicio terapie nu mi-o oferise.",
      name: "Ana P.",
      role: "Participantă curs",
    },
    {
      text: "Eram sceptic la început — cum poate un desen să schimbe ceva? Dar după ce am aplicat algoritmul de eliberare pe o situație care mă bloca de luni de zile, totul s-a deblocat natural.",
      name: "Mihai I.",
      role: "Participant mentorat",
    },
    {
      text: "Mădălina explică metoda cu atâta pasiune și claritate încât chiar și cineva fără experiență artistică poate practica neurografica. Am învățat un instrument pe care îl folosesc zilnic.",
      name: "Elena G.",
      role: "Participantă curs",
    },
    {
      text: "Am venit pentru anxietate și am plecat cu o metodă pe care o pot folosi oricând. Neurografica cu Mădălina a fost un moment de cotitură în viața mea.",
      name: "Cristina M.",
      role: "Ședință individuală",
    },
    {
      text: "După cursul de neurografică am înțeles de ce mă simțeam blocată. Algoritmii m-au ajutat să văd lucrurile dintr-o perspectivă complet nouă. Recomand din toată inima!",
      name: "Diana R.",
      role: "Participantă curs",
    },
    {
      text: "Cel mai frumos lucru e că nu trebuie să știi să desenezi. Trebuie doar să fii sinceră cu tine. Mădălina creează un spațiu unde poți fi vulnerabilă și să te transformi.",
      name: "Andreea L.",
      role: "Participantă workshop",
    },
    {
      text: "Am participat la retreat-ul de weekend și a fost o experiență transformatoare. Lucrând cu algoritmul de contact, relația mea cu partenerul s-a îmbunătățit radical.",
      name: "Laura S.",
      role: "Participantă retreat",
    },
    {
      text: "Fiecare desen neurografic e ca o conversație cu mine însămi. Am învățat să ascult ce îmi spune corpul și subconștientul. Mulțumesc, Mădălina!",
      name: "Ioana T.",
      role: "Participantă mentorat",
    },
    {
      text: "Am încercat tot felul de metode de dezvoltare personală, dar neurografica e singura care mi-a dat rezultate rapide și durabile. O practică zilnică de 15 minute îmi schimbă starea complet.",
      name: "Maria C.",
      role: "Participantă curs",
    },
  ]

  const firstColumn = testimonials.slice(0, 3)
  const secondColumn = testimonials.slice(3, 6)
  const thirdColumn = testimonials.slice(6, 9)

  return (
    <section id="testimonials" ref={sectionRef} className="py-16 sm:py-24 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 fade-in-element">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-white/60 rounded-full mr-2 animate-pulse"></span>
            Experiențe Reale
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4 sm:mb-6">
            Ce Spun <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Participanții</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-light leading-relaxed">
            Peste 130 de oameni au trecut prin cursuri, mentorate și ședințe individuale. Iată câteva din experiențele lor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in-element">
          <TestimonialsColumn testimonials={firstColumn} duration={20} />
          <TestimonialsColumn testimonials={secondColumn} duration={25} className="hidden md:block" />
          <TestimonialsColumn testimonials={thirdColumn} duration={22} className="hidden md:block" />
        </div>
      </div>
    </section>
  )
}
