'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function Hero() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'nl'
  const t = useTranslations('hero')

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 self-start px-4 py-1 rounded-full bg-[#B8960C]/10 border border-[#B8960C]/20">
            <svg className="w-5 h-5 text-[#B8960C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium text-sm text-[#B8960C]">{t('badge')}</span>
          </div>

          {/* Headline */}
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight text-balance">
            {t('headline')}
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#6B7280] max-w-prose text-pretty">
            {t('subheadline')}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Button asChild className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#1B2F4E] text-white font-medium text-sm shadow-sm transition-colors duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2F4E] focus-visible:ring-offset-2">
              <Link href={`/${locale}#contact`}>
                {t('cta')}
              </Link>
            </Button>

            <Button asChild variant="outline" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-white text-[#1B2F4E] border border-[#E5E7EB] font-medium text-sm transition-colors duration-150 hover:bg-[#F8F8F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2F4E] focus-visible:ring-offset-2">
              <Link href={`/${locale}#how-it-works`}>
                {t('secondaryCta')}
              </Link>
            </Button>
          </div>
        </div>

        {/* Right: Property Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E5E7EB] shadow-sm bg-[#F8F8F8]">
            <Image
              src="/vlad-hilitanu-oKc7vCb4SS4-unsplash.jpg"
              alt={t('imageAlt')}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}