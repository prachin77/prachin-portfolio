import type React from "react"
import type { Metadata, Viewport } from "next"
import { JetBrains_Mono } from "next/font/google"
import Script from "next/script"
import CustomCursor from "./components/portfolio/CustomCursor"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
}

export const metadata: Metadata = {
  title: "Prachin Nayak — AI/ML",
  description:
    "Portfolio of Prachin Nayak — AI/ML and backend engineer building speech models, agentic systems, and scalable infrastructure.",
  keywords:
    "Prachin Nayak, AI/ML engineer, machine learning engineer, backend engineer, speech recognition, Python, PyTorch, Go",
  authors: [{ name: "Prachin Nayak" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-icon.png",
  },
  robots: "index, follow",
  openGraph: {
    title: "Prachin Nayak — AI/ML",
    description:
      "AI/ML and backend engineering portfolio of Prachin Nayak — speech models, agentic systems, and scalable infrastructure.",
    type: "website",
    locale: "en_US",
    siteName: "Prachin Nayak",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prachin Nayak — AI/ML",
    description:
      "AI/ML and backend engineering portfolio of Prachin Nayak — speech models, agentic systems, and scalable infrastructure.",
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={jetbrainsMono.variable}
      suppressHydrationWarning
    >
      <head>
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="bg-white font-mono antialiased">
        {children}
        <CustomCursor />
        <Script
          id="intro-state-check"
          src="/intro-state.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  )
}
