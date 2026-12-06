'use client'

import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { Banknote, Building2, Clock3, ShieldCheck } from 'lucide-react'

export function TrustBadges() {
  const t = useTranslations('trust')

  const badges = [
    {
      icon: <Clock3 className="h-6 w-6" aria-hidden="true" />,
      iconBg: 'bg-[#D5E3FF] text-[#1E3A5F]',
      title: t('fast.title'),
      desc: t('fast.desc')
    },
    {
      icon: <Banknote className="h-6 w-6" aria-hidden="true" />,
      iconBg: 'bg-[#FFEFCE] text-[#3D2E00]',
      title: t('noAgent.title'),
      desc: t('noAgent.desc')
    },
    {
      icon: <ShieldCheck className="h-6 w-6" aria-hidden="true" />,
      iconBg: 'bg-[#D5E3FF] text-[#1E3A5F]',
      title: t('guaranteed.title'),
      desc: t('guaranteed.desc')
    },
    {
      icon: <Building2 className="h-6 w-6" aria-hidden="true" />,
      iconBg: 'bg-[#FFEFCE] text-[#3D2E00]',
      title: t('tenants.title'),
      desc: t('tenants.desc')
    }
  ]

  return (
    <section className="border-y border-[#C4C6CF] bg-[#F4F3F7] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-8">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="text-balance text-[28px] font-bold leading-[34px] text-[#1A1C1E] md:text-[36px] md:leading-[44px]">
            {t('title')}
          </h2>
          <p className="text-pretty text-base leading-6 text-[#43474E]">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge, index) => (
            <Card
              key={index}
              className="flex h-full flex-col gap-4 rounded-xl border border-[#C4C6CF] bg-white p-6 shadow-sm"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded ${badge.iconBg}`}>
                {badge.icon}
              </div>
              <header className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold leading-7 text-[#1A1C1E]">
                  {badge.title}
                </h3>
              </header>
              <p className="text-sm leading-5 text-[#43474E]">
                {badge.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}