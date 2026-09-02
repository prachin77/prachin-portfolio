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
  title: "Prachin Nayak | AI/ML and Backend Engineer",
  description:
    "Portfolio of Prachin Nayak — AI/ML and backend engineer building intelligent models, production machine learning systems, and scalable infrastructure.",
  keywords: "Prachin Nayak, AI/ML engineer, machine learning engineer, backend engineer, Python, PyTorch, Go",
  authors: [{ name: "Prachin Nayak" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: "index, follow",
  openGraph: {
    title: "Prachin Nayak | AI/ML and Backend Engineer",
    description: "AI/ML and backend engineering portfolio of Prachin Nayak",
    type: "website",
    locale: "en_US",
    siteName: "Prachin Nayak",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prachin Nayak | AI/ML and Backend Engineer",
    description: "AI/ML and backend engineering portfolio of Prachin Nayak",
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
