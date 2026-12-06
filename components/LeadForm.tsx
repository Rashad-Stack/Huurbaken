'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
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
    <section id="contact" className="border-t border-[#E5E7EB] bg-[#F8F8F8] py-16 md:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Card className="flex flex-col gap-8 rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-10">
          <header className="flex flex-col gap-2 text-center">
            <h2 className="text-balance text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              {t('title')}
            </h2>
            <p className="text-pretty text-base text-[#6B7280]">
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
                  <Label htmlFor="firstName">{t('firstName')}</Label>
                  <Input
                    id="firstName"
                    autoComplete="given-name"
                    {...register('firstName')}
                    placeholder={t('placeholders.firstName')}
                    aria-invalid={Boolean(errors.firstName)}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600">{t('validation.firstName')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="lastName">{t('lastName')}</Label>
                  <Input
                    id="lastName"
                    autoComplete="family-name"
                    {...register('lastName')}
                    placeholder={t('placeholders.lastName')}
                    aria-invalid={Boolean(errors.lastName)}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600">{t('validation.lastName')}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="email">{t('email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register('email')}
                    placeholder={t('placeholders.email')}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600">{t('validation.email')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="phone">{t('phone')}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    {...register('phone')}
                    placeholder={t('placeholders.phone')}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-600">{t('validation.phone')}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="propertyAddress">{t('propertyAddress')}</Label>
                  <Input
                    id="propertyAddress"
                    autoComplete="street-address"
                    {...register('propertyAddress')}
                    placeholder={t('placeholders.propertyAddress')}
                    aria-invalid={Boolean(errors.propertyAddress)}
                  />
                  {errors.propertyAddress && (
                    <p className="text-sm text-red-600">{t('validation.propertyAddress')}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="propertyType">{t('propertyType')}</Label>
                  <Controller
                    name="propertyType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        onOpenChange={(open) => {
                          if (!open) field.onBlur()
                        }}
                      >
                        <SelectTrigger
                          id="propertyType"
                          ref={field.ref}
                          aria-invalid={Boolean(errors.propertyType)}
                        >
                          <SelectValue placeholder={t('propertyType')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="APARTMENT">{t('propertyTypes.APARTMENT')}</SelectItem>
                          <SelectItem value="HOUSE">{t('propertyTypes.HOUSE')}</SelectItem>
                          <SelectItem value="BUILDING">{t('propertyTypes.BUILDING')}</SelectItem>
                          <SelectItem value="COMMERCIAL">{t('propertyTypes.COMMERCIAL')}</SelectItem>
                          <SelectItem value="OTHER">{t('propertyTypes.OTHER')}</SelectItem>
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
                <Label htmlFor="message">{t('message')}</Label>
                <Textarea
                  id="message"
                  {...register('message')}
                  rows={4}
                  placeholder={t('messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="text-sm text-red-600">{t('validation.message')}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded bg-[#1B2F4E] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-150 hover:bg-[#B8960C] focus-visible:ring-[#1B2F4E]"
              >
                {isSubmitting ? t('submitting') : t('submit')}
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
