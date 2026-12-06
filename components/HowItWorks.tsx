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
    <section id="how-it-works" className="bg-white py-12 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-2">
          <h2 className="text-balance text-[28px] font-bold leading-[34px] text-[#1A1C1E] md:text-[36px] md:leading-[44px]">
            {t('title')}
          </h2>
          <p className="text-pretty text-base leading-6 text-[#43474E]">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card
              key={step.number}
              className="flex h-full flex-col gap-4 rounded-xl border border-[#C4C6CF] bg-white p-6 shadow-none"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-semibold leading-6 tabular-nums ${
                    index === 2
                      ? 'bg-[#C9A84C] text-[#1A1C1E]'
                      : 'bg-[#1E3A5F] text-white'
                  }`}
                >
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-[#C4C6CF]" />
              </div>
              <h3 className="text-xl font-semibold leading-7 text-[#1A1C1E]">
                {step.title}
              </h3>
              <p className="text-base leading-6 text-[#43474E]">
                {step.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}