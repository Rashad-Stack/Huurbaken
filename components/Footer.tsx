'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export function Footer() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'nl'
  const t = useTranslations('footer')

  return (
    <footer id="contact" className="bg-[#1B2F4E] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Logo + Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href={`/${locale}`} className="mb-4">
              <Image
                src="/logo.svg"
                alt="Huurbaken"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-[#B8960C] text-sm font-medium">
              {t('tagline')}
            </p>
          </div>

          {/* Right: Copyright */}
          <div className="text-center md:text-right">
            <p className="text-[#9CA3AF] text-sm">
              &copy; {new Date().getFullYear()} Huurbaken. {t('rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}