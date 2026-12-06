'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'

export default function ThankYouPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'nl'
  const t = useTranslations('thankYou')

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 bg-white">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 mx-auto mb-8 bg-[#16A34A]/10 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-[#16A34A]" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
          {t('headline')}
        </h1>
        <p className="text-lg text-[#6B7280] mb-8">
          {t('subtext')}
        </p>
        <Link href={`/${locale}`}>
          <Button className="w-full bg-[#1B2F4E] hover:bg-[#1B2F4E]/90 text-white py-3.5 text-lg">
            {t('backHome')}
          </Button>
        </Link>
      </div>
    </div>
  )
}