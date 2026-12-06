'use client'

import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'

export function HowItWorks() {
  const t = useTranslations('howItWorks')

  const steps = [
    {
      number: '1',
      title: t('step1.title'),
      desc: t('step1.desc')
    },
    {
      number: '2',
      title: t('step2.title'),
      desc: t('step2.desc')
    },
    {
      number: '3',
      title: t('step3.title'),
      desc: t('step3.desc')
    }
  ]

  return (
    <section id="how-it-works" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="font-bold text-3xl sm:text-4xl text-[#1A1A1A] text-balance">
            {t('title')}
          </h2>
          <p className="text-base text-[#6B7280] text-pretty">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {steps.map((step, index) => (
            <Card key={index} className="h-full flex flex-col gap-4 p-6 rounded-lg border border-[#E5E7EB] bg-white">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-[#1B2F4E] text-white font-medium text-lg tabular-nums flex items-center justify-center shrink-0">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-[#E5E7EB]" />
              </div>
              <h3 className="font-semibold text-lg text-[#1A1A1A]">
                {step.title}
              </h3>
              <p className="text-base text-[#6B7280]">
                {step.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}