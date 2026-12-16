import '../globals.css'
import { meta } from '@/lib/meta'
import { Analytics } from '@vercel/analytics/next'
import Script from "next/script";

export const metadata = meta('de')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}<Analytics /><Script src="https://www.vibe-league.com/t.js" strategy="afterInteractive" /></body>
    </html>
  )
}
