import { prisma } from '@/lib/prisma'
import { sendLeadNotification } from '@/lib/lead-notifications'
import type { LeadInput } from '@/lib/validations'

export async function createLead(input: LeadInput) {
  const lead = await prisma.lead.create({ data: input })
  const emailSent = await sendLeadNotification(input)

  return { leadId: lead.id, emailSent }
}
