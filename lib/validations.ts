import { z } from 'zod'

export const emailSchema = z.string().email()

export const leadSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: emailSchema,
  phone: z.string().min(10).max(20),
  propertyAddress: z.string().min(5).max(200),
  propertyType: z.enum(['APARTMENT', 'HOUSE', 'BUILDING', 'COMMERCIAL', 'OTHER']),
  message: z.string().max(500).optional(),
  locale: z.enum(['nl', 'en']),
})

export type LeadInput = z.infer<typeof leadSchema>