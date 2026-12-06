'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('nav')

  const currentLocale = pathname.split('/')[1] || 'nl'
  const otherLocale = currentLocale === 'nl' ? 'en' : 'nl'

  const switchLocale = () => {
    const newPath = pathname.replace(`/${currentLocale}`, `/${otherLocale}`)
    router.push(newPath)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${currentLocale}`} className="flex items-center space-x-2">
            <img
              src="/logo.svg"
              alt="Huurbaken"
              className="h-10 w-auto"
            />
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href={`/${currentLocale}#how-it-works`}
              className="text-[#1A1A1A] hover:text-[#1B2F4E] font-medium transition-colors"
            >
              {t('howItWorks')}
            </Link>
            <Link
              href={`/${currentLocale}#contact`}
              className="text-[#1A1A1A] hover:text-[#1B2F4E] font-medium transition-colors"
            >
              {t('contact')}
            </Link>
          </div>

          {/* Right side: Language toggle + CTA */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={switchLocale}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#F8F8F8] hover:bg-[#E5E7EB] transition-colors text-sm font-medium"
            >
              <span className={currentLocale === 'nl' ? 'text-[#1B2F4E] font-semibold' : 'text-[#6B7280]'}>
                NL
              </span>
              <span className="text-[#E5E7EB]">|</span>
              <span className={currentLocale === 'en' ? 'text-[#1B2F4E] font-semibold' : 'text-[#6B7280]'}>
                EN
              </span>
            </button>

            {/* CTA Button */}
            <Link href={`/${currentLocale}#lead-form`}>
              <Button className="bg-[#1B2F4E] hover:bg-[#1B2F4E]/90 text-white px-6 py-2.5">
                {t('getOffer')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}