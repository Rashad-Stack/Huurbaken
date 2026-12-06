'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'

export function HowItWorks() {
  const t = useTranslations('howItWorks')

  const steps = [
    {
      number: '01',
      title: t('step1.title'),
      desc: t('step1.desc')
    },
    {
      number: '02',
      title: t('step2.title'),
      desc: t('step2.desc')
    },
    {
      number: '03',
      title: t('step3.title'),
      desc: t('step3.desc')
    }
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="border-[#E5E7EB] hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#1B2F4E] flex items-center justify-center text-white font-bold text-2xl">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#6B7280]">
                  {step.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}