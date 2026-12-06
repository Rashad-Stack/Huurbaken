import { useLocale } from 'next-intl'
import { isLocale } from './locales'

export function useAppLocale() {
  const locale = useLocale()

  if (!isLocale(locale)) {
    throw new Error(`Unsupported locale: ${locale}`)
  }

  return locale
}
