import { useTranslations } from 'next-intl'
import { StatusPage } from '@/components/StatusPage'
import { useAppLocale } from '@/i18n/useAppLocale'

export default function NotFound() {
  const locale = useAppLocale()
  const t = useTranslations('feedback.notFound')

  return (
    <StatusPage
      status="404"
      title={t('title')}
      description={t('description')}
      homeHref={`/${locale}`}
      homeLabel={t('home')}
    />
  )
}
