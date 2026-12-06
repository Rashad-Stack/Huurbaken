import { notFound } from 'next/navigation'
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

type Locale = (typeof routing.locales)[number]

function isLocale(locale: string): locale is Locale {
  return routing.locales.some((supportedLocale) => supportedLocale === locale)
}

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? routing.defaultLocale
  if (!isLocale(locale)) notFound()

  return {
    locale,
    messages: (await import(`../i18n/${locale}.json`)).default
  }
})