'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Check } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'

export default function ThankYouPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'nl'
  const t = useTranslations('thankYou')

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-[#F4F3F7] px-4 py-12 md:px-8 md:py-20">
        <article className="flex w-full max-w-lg flex-col items-center gap-6 rounded-2xl border border-[#C4C6CF] bg-white p-8 text-center shadow-sm md:p-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#166534]">
              <Check aria-hidden="true" className="h-6 w-6 text-white" strokeWidth={3} />
            </div>
          </div>

          <header className="flex flex-col gap-2">
            <h1 className="text-balance text-[28px] font-bold leading-[34px] text-[#1A1C1E] md:text-[36px] md:leading-[44px]">
              {t('headline')}
            </h1>
            <p className="text-pretty text-lg leading-7 text-[#43474E]">
              {t('subtext')}
            </p>
          </header>

          <div className="flex w-full justify-center border-t border-[#C4C6CF] pt-4">
            <Button
              asChild
              className="h-auto gap-2 rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold leading-5 text-white shadow-sm transition-opacity duration-150 hover:bg-[#1E3A5F] hover:opacity-90 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
            >
              <Link href={`/${locale}`}>
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                {t('backHome')}
              </Link>
            </Button>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}