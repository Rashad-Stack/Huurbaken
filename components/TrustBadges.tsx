'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, Shield, Home, Users } from 'lucide-react'

export function TrustBadges() {
  const t = useTranslations('trust')

  const badges = [
    {
      icon: CheckCircle2,
      title: t('fast.title'),
      desc: t('fast.desc')
    },
    {
      icon: Shield,
      title: t('noAgent.title'),
      desc: t('noAgent.desc')
    },
    {
      icon: Home,
      title: t('guaranteed.title'),
      desc: t('guaranteed.desc')
    },
    {
      icon: Users,
      title: t('tenants.title'),
      desc: t('tenants.desc')
    }
  ]

  return (
    <section id="trust" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] text-center mb-12">
          {t('title')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <Card key={index} className="bg-white border-[#E5E7EB] hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-[#1B2F4E]/10 rounded-xl flex items-center justify-center">
                  <badge.icon className="w-7 h-7 text-[#1B2F4E]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                  {badge.title}
                </h3>
                <p className="text-[#6B7280] text-sm">
                  {badge.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}