'use client'

import { useEffect } from 'react'
import { Inter } from 'next/font/google'
import '@/app/globals.css'
import { StatusPage } from '@/components/StatusPage'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

type GlobalErrorProps = {
  error: Error & { digest?: string }
  retry: () => void
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="nl" className={`${inter.variable} font-[var(--font-inter)] antialiased`}>
      <body className="bg-white text-[#1A1A1A]">
        <StatusPage
          status="500"
          title="Er is iets misgegaan / Something went wrong"
          description="Probeer het opnieuw. / Please try again."
          homeHref="/nl"
          homeLabel="Terug naar Huurbaken / Back to Huurbaken"
        >
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center justify-center rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold leading-5 text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
          >
            Opnieuw proberen / Try again
          </button>
        </StatusPage>
      </body>
    </html>
  )
}
