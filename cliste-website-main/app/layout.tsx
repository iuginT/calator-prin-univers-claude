import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import "./globals.css"
import { PageTransition } from "@/components/page-transition"
import { NavigationTransition } from "@/components/navigation-transition"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Dancing_Script, Caveat } from "next/font/google"

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Neurografica - Transformă-ți Viața prin Artă",
  description:
    "Descoperă puterea neurograficii. Metoda inovatoare care combină arta cu psihologia pentru dezvoltare personală, reducerea stresului și deblocarea creativității.",
  keywords: [
    "neurografica",
    "dezvoltare personală",
    "artă transformativă",
    "creativitate",
    "reducere stress",
    "mindfulness",
    "cursuri online",
  ],
  authors: [{ name: "Cliste" }],
  creator: "Cliste",
  publisher: "Cliste",
  metadataBase: new URL("https://neurografica-website.netlify.app"),
  icons: {
    icon: [
      { url: "/images/cliste-logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/cliste-logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/images/cliste-logo.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/images/cliste-logo.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://neurografica-website.netlify.app",
    title: "Neurografica - Transformă-ți Viața prin Artă",
    description:
      "Descoperă puterea neurograficii. Metoda inovatoare care combină arta cu psihologia pentru dezvoltare personală, reducerea stresului și deblocarea creativității.",
    siteName: "Neurografica",
    images: [
      {
        url: "/images/cliste-logo.png",
        width: 1200,
        height: 630,
        alt: "Neurografica - Cliste",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neurografica - Transformă-ți Viața prin Artă",
    description:
      "Descoperă puterea neurograficii. Metoda inovatoare care combină arta cu psihologia pentru dezvoltare personală.",
    images: ["/images/cliste-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro">
      <body className={`font-sans antialiased ${dancingScript.variable} ${caveat.variable}`}>
        <Suspense fallback={null}>
          <NavigationTransition />
          <PageTransition>{children}</PageTransition>
        </Suspense>
        {process.env.NEXT_PUBLIC_ENABLE_SPEED_INSIGHTS === "true" && <SpeedInsights />}
      </body>
    </html>
  )
}
