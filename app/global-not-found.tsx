import { Inter } from 'next/font/google'
import type { Metadata } from 'next'
import '@/app/globals.css'
import { StatusPage } from '@/components/StatusPage'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '404 | Huurbaken',
  description: 'Pagina niet gevonden / Page not found',
}

export default function GlobalNotFound() {
  return (
    <html lang="nl" className={`${inter.variable} font-[var(--font-inter)] antialiased`}>
      <body className="bg-white text-[#1A1A1A]">
        <StatusPage
          status="404"
          title="Pagina niet gevonden / Page not found"
          description="De pagina bestaat niet of is verplaatst. / This page does not exist or has moved."
          homeHref="/nl"
          homeLabel="Terug naar Huurbaken / Back to Huurbaken"
        />
      </body>
    </html>
  )
}
