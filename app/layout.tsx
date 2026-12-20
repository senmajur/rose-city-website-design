import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })

export const metadata: Metadata = {
  title: "Rose City Distribution Group | Canadian Importer & Fulfillment Partner",
  description:
    "CBSA-registered importer offering compliant cross-border sourcing, flexible warehousing, and coast-to-coast fulfillment across Canada.",
  generator: "v0.app",
  openGraph: {
    title: "Rose City Distribution Group | Canadian Importer & Fulfillment Partner",
    description:
      "CBSA-registered importer offering compliant cross-border sourcing, flexible warehousing, and coast-to-coast fulfillment across Canada.",
    siteName: "Rose City Distribution Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rose City Distribution Group | Canadian Importer & Fulfillment Partner",
    description:
      "CBSA-registered importer offering compliant cross-border sourcing, flexible warehousing, and coast-to-coast fulfillment across Canada.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
