'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { StatusPage } from '@/components/StatusPage'
import { useAppLocale } from '@/i18n/useAppLocale'

type ErrorPageProps = {
  error: Error & { digest?: string }
  retry: () => void
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  const locale = useAppLocale()
  const t = useTranslations('feedback.error')

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <StatusPage
      status="500"
      title={t('title')}
      description={t('description')}
      homeHref={`/${locale}`}
      homeLabel={t('home')}
    >
      <button
        type="button"
        onClick={retry}
        className="inline-flex items-center justify-center rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold leading-5 text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
      >
        {t('retry')}
      </button>
    </StatusPage>
  )
}
