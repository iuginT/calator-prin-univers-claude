import dynamic from "next/dynamic"
import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { HeroSection } from "@/components/hero-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { ElementsSection } from "@/components/elements-section"
import { AlgorithmsSection } from "@/components/algorithms-section"
import { AITeamSection } from "@/components/ai-team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ROICalculatorSection } from "@/components/roi-calculator-section"
import { CTASection } from "@/components/cta-section"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { Footer } from "@/components/footer"

// Lazy load Aurora component (heavy OGL library) with no SSR
const Aurora = dynamic(() => import("@/components/Aurora"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 w-full h-full" style={{ background: "oklch(0.15 0.08 295)" }} />
  ),
})

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden" style={{ background: "oklch(0.15 0.08 295)" }}>
      <main className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 w-full h-full" style={{ opacity: 0.55 }}>
          <Aurora
            colorStops={["#D4827A", "#C8956A", "#9B7BC9"]}
            amplitude={0.8}
            blend={0.4}
            speed={0.5}
          />
        </div>
        <div className="relative z-10">
          <ScrollIndicator />
          <GlassmorphismNav />
          <HeroSection />
          <ProblemSolutionSection />
          <ElementsSection />
          <AlgorithmsSection />
          <AITeamSection />
          <TestimonialsSection />
          <ROICalculatorSection />
          <CTASection />
          <Footer />
        </div>
      </main>
    </div>
  )
}
