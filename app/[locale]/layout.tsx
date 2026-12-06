import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import '@/app/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata = {
  title: 'Huurbaken',
  description: 'Verkoop uw verhuurde woning direct met zekerheid'
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const resolvedParams = await params
  const resolvedLocale = resolvedParams.locale
  const messages = await getMessages()

  return (
    <html lang={resolvedLocale} className={`${inter.variable} font-sans antialiased`}>
      <body className="bg-white text-[#1A1A1A]">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}