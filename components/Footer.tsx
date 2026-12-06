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
    <footer className="border-t border-[#C4C6CF] bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Link href={`/${locale}`}>
            <Image
              src="/logo.svg"
              alt={t('logoAlt')}
              className="h-8 w-auto object-contain self-start"
              width={200}
              height={53}
            />
          </Link>
          <p className="text-sm text-[#43474E] max-w-md">
            {t('tagline')}
          </p>
        </div>
        <p className="text-sm text-[#43474E]">
          &copy; {new Date().getFullYear()} Huurbaken B.V. {t('rights')}
        </p>
      </div>
    </footer>
  )
}