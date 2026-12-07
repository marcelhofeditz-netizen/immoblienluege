import '../globals.css'
import { meta } from '@/lib/meta'
import { Analytics } from '@vercel/analytics/next'

export const metadata = meta('de')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}<Analytics /></body>
    </html>
  )
}
