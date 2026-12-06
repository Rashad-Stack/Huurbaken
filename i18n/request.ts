import { notFound } from 'next/navigation'
import { getRequestConfig } from 'next-intl/server'
import { isLocale } from './locales'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? routing.defaultLocale
  if (!isLocale(locale)) notFound()

  return {
    locale,
    messages: (await import(`../i18n/${locale}.json`)).default
  }
})