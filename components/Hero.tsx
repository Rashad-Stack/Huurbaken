'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

export function Hero() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'nl'
  const t = useTranslations('hero')

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <Badge className="mb-6 inline-block bg-[#B8960C]/10 text-[#B8960C] border border-[#B8960C]/20 px-4 py-1.5 text-sm font-medium">
              {t('badge')}
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight mb-6">
              {t('headline')}
            </h1>
            <p className="text-lg sm:text-xl text-[#6B7280] mb-8 max-w-xl mx-auto lg:mx-0">
              {t('subheadline')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href={`/${locale}#lead-form`}>
                <Button className="bg-[#1B2F4E] hover:bg-[#1B2F4E]/90 text-white px-8 py-3.5 text-lg w-full sm:w-auto">
                  {t('cta')}
                </Button>
              </Link>
              <Link href={`/${locale}#how-it-works`}>
                <Button variant="outline" className="border-[#1B2F4E] text-[#1B2F4E] hover:bg-[#1B2F4E]/5 px-8 py-3.5 text-lg w-full sm:w-auto">
                  {t('secondaryCta')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Property Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-[#F8F8F8]">
              <Image
                src="/hero-property.jpg"
                alt="Dutch property"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}