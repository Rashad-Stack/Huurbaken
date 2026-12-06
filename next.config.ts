import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig = {
  experimental: {
    globalNotFound: true
  },
  images: {
    remotePatterns: [
      new URL('https://**')
    ]
  }
}

export default withNextIntl(nextConfig)
