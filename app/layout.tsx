import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
const title = 'Rose City Distribution Group | Canadian Specialty Retail'
const description = 'Rose City Distribution Group buys from brands and distributors for six specialty stores. Connect with our buying team in Hamilton, Ontario.'
const preview = process.env.VERCEL_ENV !== 'production'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rosecitydistributiongroup.com'),
  title, description,
  alternates: { canonical: '/' },
  robots: {index: !preview, follow: !preview},
  openGraph: { title, description, type: 'website', locale:'en_CA', url:'/', images:['/ivory/hero.jpg'] },
  twitter: { card:'summary_large_image', title, description, images:['/ivory/hero.jpg'] }
}
export default function RootLayout({children}: {children: React.ReactNode}) {
 return <html lang="en-CA"><head><link rel="stylesheet" href="/ivory/site.css" /></head>
 <body className="d1">{children}{!preview && <Analytics />}</body></html>
}
