'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('nav')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const currentLocale = pathname.split('/')[1] === 'en' ? 'en' : 'nl'

  const switchLocale = (locale: 'nl' | 'en') => {
    if (locale !== currentLocale) {
      const localizedPathname = pathname.replace(/^\/(nl|en)(?=\/|$)/, `/${locale}`)
      router.push(`${localizedPathname}${window.location.search}${window.location.hash}`)
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href={`/${currentLocale}`} className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2F4E] rounded">
          <Image
            src="/logo.svg"
            alt={t('logoAlt')}
            className="h-10 w-auto object-contain"
            width={200}
            height={53}
          />
        </Link>

        {/* Nav Links */}
        <nav aria-label={t('primaryNavigation')} className="hidden md:flex items-center gap-8">
          <Link
            href={`/${currentLocale}#how-it-works`}
            className="font-medium text-sm text-[#6B7280] hover:text-[#1B2F4E] transition-colors duration-150"
          >
            {t('howItWorks')}
          </Link>
          <Link
            href={`/${currentLocale}#contact`}
            className="font-medium text-sm text-[#6B7280] hover:text-[#1B2F4E] transition-colors duration-150"
          >
            {t('contact')}
          </Link>
        </nav>

        {/* Right side: Language toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Language Toggle NL / EN */}
          <div role="group" aria-label={t('languageSelector')} className="inline-flex items-center rounded border border-[#E5E7EB] bg-[#F8F8F8] p-1">
            <button
              type="button"
              onClick={() => switchLocale('nl')}
              disabled={currentLocale === 'nl'}
              className={`px-2 py-1 rounded text-sm font-medium transition-colors duration-150 ${
                currentLocale === 'nl'
                  ? 'bg-white text-[#1B2F4E] shadow-sm'
                  : 'text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
              aria-pressed={currentLocale === 'nl'}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => switchLocale('en')}
              disabled={currentLocale === 'en'}
              className={`px-2 py-1 rounded text-sm font-medium transition-colors duration-150 ${
                currentLocale === 'en'
                  ? 'bg-white text-[#1B2F4E] shadow-sm'
                  : 'text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
              aria-pressed={currentLocale === 'en'}
            >
              EN
            </button>
          </div>

          {/* CTA Button */}
          <Button asChild className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#1B2F4E] text-white font-medium text-sm shadow-sm transition-colors duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2F4E] focus-visible:ring-offset-2">
            <Link href={`/${currentLocale}#contact`}>
              {t('getOffer')}
            </Link>
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#E5E7EB] bg-white text-[#1A1A1A] transition-colors duration-150 hover:bg-[#F8F8F8]"
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div id="mobile-nav" className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden border-t border-[#E5E7EB] bg-white px-4 py-4`}>
        <div className="flex flex-col gap-4">
          <Link
            href={`/${currentLocale}#how-it-works`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-medium text-sm text-[#1A1A1A] py-1"
          >
            {t('howItWorks')}
          </Link>
          <Link
            href={`/${currentLocale}#contact`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-medium text-sm text-[#1A1A1A] py-1"
          >
            {t('contact')}
          </Link>
          <Link
            href={`/${currentLocale}#contact`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 rounded bg-[#1B2F4E] text-white font-medium text-sm"
          >
            {t('getOffer')}
          </Link>
        </div>
      </div>
    </header>
  )
}