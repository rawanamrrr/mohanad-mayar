import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { RomanticAudio } from "@/components/romantic-audio"
import { LanguageProvider } from "@/contexts/LanguageContext"
import { LanguageToggle } from "@/components/language-toggle"
import { Footer } from "@/components/footer"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://mohanad-mayar.digitivaa.com"),
  title: "Mohanad & Mayar - Wedding Celebration",
  description: "Join us in celebrating Mohanad & Mayar's wedding",
  generator: "Digitiva",
  openGraph: {
    url: "https://mohanad-mayar.digitivaa.com/",
    type: "website",
    title: "Mohanad & Mayar - Wedding Celebration",
    description: "Join us in celebrating Mohanad & Mayar's wedding",
    images: [
      {
        url: "https://mohanad-mayar.digitivaa.com/preview.webp",
        width: 1200,
        height: 630,
        alt: "Mohanad & Mayar Wedding Celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohanad & Mayar - Wedding Celebration",
    description: "Join us in celebrating Mohanad & Mayar's wedding",
    images: ["https://mohanad-mayar.digitivaa.com/preview.webp"],
  },
  icons: {
    icon: "/invitation-design.jpg?v=3",
    apple: "/invitation-design.jpg?v=3",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Open Graph tags for Facebook & WhatsApp previews */}
        <meta property="og:url" content="https://mohanad-mayar.digitivaa.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mohanad & Mayar - Wedding Celebration" />
        <meta property="og:description" content="Join us in celebrating Mohanad & Mayar's wedding" />
        <meta
          property="og:image"
          content="https://mohanad-mayar.digitivaa.com/preview.webp"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Mohanad & Mayar Wedding Celebration" />
        {/* Removed invalid fb:app_id since it's not needed for basic sharing */}

        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mohanad & Mayar - Wedding Celebration" />
        <meta name="twitter:description" content="Join us in celebrating Mohanad & Mayar's wedding" />
        <meta name="twitter:image" content="https://mohanad-mayar.digitivaa.com/preview.webp" />

        {/* Preload Preview Image for Social Media & Performance */}
        <link
          rel="preload"
          href="/preview.webp"
          as="image"
          type="image/webp"
        />
        {/* Preload JPG with high priority to eliminate lag on Netlify */}
        <link
          rel="preload"
          href="/invitation-design.jpg?v=3"
          as="image"
          type="image/jpeg"
        />
        {/* Preload video and poster for faster intro */}
        <link
          rel="preload"
          href="/wedding-video.mp4"
          as="video"
          type="video/mp4"
        />
        {/* Preconnect to domains for faster loading */}
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="preconnect" href="https://maps.gstatic.com" />
        {/* Preload Google Fonts */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap"
          as="style"
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${playfair.variable}`}>
        <LanguageProvider>
          <Suspense fallback={null}>
            <LanguageToggle />
            {children}
            <RomanticAudio />
            <Footer />
          </Suspense>
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}