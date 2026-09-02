import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
}

export const metadata: Metadata = {
  title: "Prachin Nayak | Backend & Systems Engineer",
  description:
    "Portfolio of Prachin Nayak — backend and systems engineer building scalable infrastructure, AI systems, and high-performance developer tools.",
  keywords: "Prachin Nayak, backend engineer, systems engineer, Go, Python, AI, machine learning, infrastructure",
  authors: [{ name: "Prachin Nayak" }],
  robots: "index, follow",
  openGraph: {
    title: "NexoraSIM™ - AI-Driven eSIM & IoT Platform",
    description: "GSMA-compliant eSIM and IoT connectivity platform for Myanmar",
    type: "website",
    locale: "en_US",
    siteName: "NexoraSIM",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexoraSIM™ - AI-Driven eSIM & IoT Platform",
    description: "GSMA-compliant eSIM and IoT connectivity platform for Myanmar",
  },
  manifest: "/manifest.json",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
