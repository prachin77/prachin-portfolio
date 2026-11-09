import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import CustomCursor from "./components/portfolio/CustomCursor"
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
}

export const metadata: Metadata = {
  title: "Prachin Nayak — AI/ML & Backend Engineer",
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
    title: "Prachin Nayak — AI/ML & Backend Engineer",
    description:
      "AI/ML and backend engineering portfolio of Prachin Nayak — speech models, agentic systems, and scalable infrastructure.",
    type: "website",
    locale: "en_US",
    siteName: "Prachin Nayak",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prachin Nayak — AI/ML & Backend Engineer",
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.introSeen='1'}}catch(e){}",
          }}
        />
      </head>
      <body className="bg-white font-sans antialiased">
        {children}
        <CustomCursor />
      </body>
    </html>
  )
}
