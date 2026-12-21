import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Manrope } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })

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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
  localStorage.setItem("rose-city-theme", "dark");
  document.documentElement.classList.remove("light");
  document.documentElement.classList.add("dark");
} catch (_) {}`,
          }}
        />
      </head>
      <body className={`${dmSans.className} ${dmSans.variable} ${manrope.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          storageKey="rose-city-theme"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
