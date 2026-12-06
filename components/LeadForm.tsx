'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { leadSchema, type LeadInput } from '@/lib/validations'

export function LeadForm() {
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('form')
  const locale = (pathname.split('/')[1] || 'nl') as 'nl' | 'en'
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      locale
    }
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

      // Redirect to thank you page
      router.push(`/${locale}/thank-you`)
      reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : t('error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="lead-form" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white shadow-xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                {t('title')}
              </CardTitle>
              <CardDescription className="text-[#6B7280] mt-2">
                {t('subtitle')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                {/* First Name + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">{t('firstName')}</Label>
                    <Input
                      id="firstName"
                      {...register('firstName')}
                      className={errors.firstName ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                      placeholder="Jan"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm">{errors.firstName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">{t('lastName')}</Label>
                    <Input
                      id="lastName"
                      {...register('lastName')}
                      className={errors.lastName ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                      placeholder="Jansen"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm">{errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email')}
                      className={errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                      placeholder="jan@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('phone')}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className={errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                      placeholder="+31 6 12345678"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Property Address */}
                <div className="space-y-2">
                  <Label htmlFor="propertyAddress">{t('propertyAddress')}</Label>
                  <Input
                    id="propertyAddress"
                    {...register('propertyAddress')}
                    className={errors.propertyAddress ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                    placeholder="Hoofdstraat 123, 1012 AB Amsterdam"
                  />
                  {errors.propertyAddress && (
                    <p className="text-red-500 text-sm">{errors.propertyAddress.message}</p>
                  )}
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <Label htmlFor="propertyType">{t('propertyType')}</Label>
                  <Select
                    onValueChange={(value) => register('propertyType').onChange({ target: { value } } as any)}
                    defaultValue={''}
                  >
                    <SelectTrigger
                      id="propertyType"
                      className={errors.propertyType ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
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
                  {errors.propertyType && (
                    <p className="text-red-500 text-sm">{errors.propertyType.message}</p>
                  )}
                </div>

                {/* Additional Info */}
                <div className="space-y-2">
                  <Label htmlFor="message">{t('message')}</Label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    rows={4}
                    placeholder={t('messagePlaceholder')}
                    className={errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-[#1B2F4E] hover:bg-[#1B2F4E]/90 text-white py-3.5 text-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t('submitting') : t('submit')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}