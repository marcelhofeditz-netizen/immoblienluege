import '../../globals.css'
import { meta } from '@/lib/meta'
import { Analytics } from '@vercel/analytics/next'

export const metadata = meta('en')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}<Analytics /></body>
    </html>
  )
}
