'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { leadSchema, type LeadInput } from '@/lib/validations'

const inputClassName =
  'h-auto w-full rounded-lg border-[#C4C6CF] bg-white px-4 py-2.5 text-base leading-6 text-[#1A1C1E] placeholder:text-[#43474E] focus-visible:border-[#1E3A5F] focus-visible:ring-[#D5E3FF] focus-visible:ring-offset-0 md:text-base'

const iconInputClassName = `${inputClassName} pl-10`

const labelClassName = 'text-xs font-semibold leading-4 text-[#1A1C1E]'

export function LeadForm() {
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('form')
  const locale = pathname.split('/')[1] === 'en' ? 'en' : 'nl'
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { locale }
  })

  const onSubmit = async (data: LeadInput) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || t('error'))
      }

      reset()
      router.push(`/${locale}/thank-you`)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-t border-[#C4C6CF] bg-[#F4F3F7] py-12 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <Card className="flex flex-col gap-8 rounded-2xl border border-[#C4C6CF] bg-white p-6 shadow-sm md:p-12">
          <header className="flex flex-col gap-2 text-center">
            <h2 className="text-balance text-[28px] font-bold leading-[34px] text-[#1A1C1E] md:text-[36px] md:leading-[44px]">
              {t('title')}
            </h2>
            <p className="text-pretty text-base leading-6 text-[#43474E]">
              {t('subtitle')}
            </p>
          </header>

          <CardContent className="p-0">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              {error && (
                <p role="alert" className="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="firstName" className={labelClassName}>{t('firstName')}</Label>
                  <Input
                    id="firstName"
                    autoComplete="given-name"
                    {...register('firstName')}
                    placeholder={t('placeholders.firstName')}
                    aria-invalid={Boolean(errors.firstName)}
                    className={inputClassName}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600">{t('validation.firstName')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="lastName" className={labelClassName}>{t('lastName')}</Label>
                  <Input
                    id="lastName"
                    autoComplete="family-name"
                    {...register('lastName')}
                    placeholder={t('placeholders.lastName')}
                    aria-invalid={Boolean(errors.lastName)}
                    className={inputClassName}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600">{t('validation.lastName')}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="email" className={labelClassName}>{t('email')}</Label>
                  <div className="relative flex items-center">
                    <Mail aria-hidden="true" className="pointer-events-none absolute left-3 h-4 w-4 text-[#43474E]" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      placeholder={t('placeholders.email')}
                      aria-invalid={Boolean(errors.email)}
                      className={iconInputClassName}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-600">{t('validation.email')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="phone" className={labelClassName}>{t('phone')}</Label>
                  <div className="relative flex items-center">
                    <Phone aria-hidden="true" className="pointer-events-none absolute left-3 h-4 w-4 text-[#43474E]" />
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      {...register('phone')}
                      placeholder={t('placeholders.phone')}
                      aria-invalid={Boolean(errors.phone)}
                      className={iconInputClassName}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-red-600">{t('validation.phone')}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="propertyAddress" className={labelClassName}>{t('propertyAddress')}</Label>
                  <div className="relative flex items-center">
                    <MapPin aria-hidden="true" className="pointer-events-none absolute left-3 h-4 w-4 text-[#43474E]" />
                    <Input
                      id="propertyAddress"
                      autoComplete="street-address"
                      {...register('propertyAddress')}
                      placeholder={t('placeholders.propertyAddress')}
                      aria-invalid={Boolean(errors.propertyAddress)}
                      className={iconInputClassName}
                    />
                  </div>
                  {errors.propertyAddress && (
                    <p className="text-sm text-red-600">{t('validation.propertyAddress')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="propertyType" className={labelClassName}>{t('propertyType')}</Label>
                  <Controller
                    name="propertyType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value ?? ''}
                        onValueChange={field.onChange}
                        onOpenChange={(open) => {
                          if (!open) field.onBlur()
                        }}
                      >
                        <SelectTrigger
                          id="propertyType"
                          ref={field.ref}
                          aria-invalid={Boolean(errors.propertyType)}
                          className="h-auto w-full rounded-lg border-[#C4C6CF] bg-white px-4 py-2.5 text-base leading-6 text-[#1A1C1E] focus:ring-[#D5E3FF] focus:ring-offset-0"
                        >
                          <SelectValue placeholder={t('selectPropertyType')} />
                        </SelectTrigger>
                        <SelectContent className="border-[#C4C6CF] bg-white text-[#1A1C1E]">
                          <SelectItem value="APARTMENT" className="text-base">{t('propertyTypes.APARTMENT')}</SelectItem>
                          <SelectItem value="HOUSE" className="text-base">{t('propertyTypes.HOUSE')}</SelectItem>
                          <SelectItem value="BUILDING" className="text-base">{t('propertyTypes.BUILDING')}</SelectItem>
                          <SelectItem value="COMMERCIAL" className="text-base">{t('propertyTypes.COMMERCIAL')}</SelectItem>
                          <SelectItem value="OTHER" className="text-base">{t('propertyTypes.OTHER')}</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.propertyType && (
                    <p className="text-sm text-red-600">{t('validation.propertyType')}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor="message" className={labelClassName}>{t('message')}</Label>
                <Textarea
                  id="message"
                  {...register('message')}
                  rows={4}
                  placeholder={t('messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-lg border-[#C4C6CF] bg-white px-4 py-2.5 text-base leading-6 text-[#1A1C1E] placeholder:text-[#43474E] focus-visible:border-[#1E3A5F] focus-visible:ring-[#D5E3FF] focus-visible:ring-offset-0"
                />
                {errors.message && (
                  <p className="text-sm text-red-600">{t('validation.message')}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-auto w-full rounded-lg bg-[#1E3A5F] px-6 py-3 text-sm font-semibold leading-5 text-white shadow-sm transition-opacity duration-150 hover:bg-[#1E3A5F] hover:opacity-90 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
              >
                {isSubmitting ? t('submitting') : t('submit')}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
