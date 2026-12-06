'use client'

import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'

export function TrustBadges() {
  const t = useTranslations('trust')

  const badges = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconBg: 'bg-[#1B2F4E]/10 text-[#1B2F4E]',
      title: t('fast.title'),
      desc: t('fast.desc')
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconBg: 'bg-[#B8960C]/10 text-[#B8960C]',
      title: t('noAgent.title'),
      desc: t('noAgent.desc')
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconBg: 'bg-[#1B2F4E]/10 text-[#1B2F4E]',
      title: t('guaranteed.title'),
      desc: t('guaranteed.desc')
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
        </svg>
      ),
      iconBg: 'bg-[#B8960C]/10 text-[#B8960C]',
      title: t('tenants.title'),
      desc: t('tenants.desc')
    }
  ]

  return (
    <section className="py-16 bg-[#F8F8F8] border-y border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="font-bold text-3xl sm:text-4xl text-[#1A1A1A] text-balance">
            {t('title')}
          </h2>
          <p className="text-base text-[#6B7280] text-pretty">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {badges.map((badge, index) => (
            <Card key={index} className="h-full flex flex-col gap-4 p-6 rounded-lg bg-white border border-[#E5E7EB] shadow-sm">
              <div className={`w-11 h-11 rounded ${badge.iconBg} flex items-center justify-center`}>
                {badge.icon}
              </div>
              <header className="flex flex-col gap-1">
                <h3 className="font-semibold text-lg text-[#1A1A1A]">
                  {badge.title}
                </h3>
              </header>
              <p className="text-sm text-[#6B7280]">
                {badge.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}