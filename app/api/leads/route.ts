import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getResend } from '@/lib/resend'
import { leadSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = leadSchema.parse(body)

    // Save to database
    const lead = await prisma.lead.create({
      data: validatedData
    })

    // Send email notification
    let emailSent = false

    try {
      const apiKeyExists = Boolean(process.env.RESEND_API_KEY)
      console.log('API Key exists:', apiKeyExists)

      if (!apiKeyExists) {
        throw new Error('RESEND_API_KEY is not configured')
      }

      const recipient = process.env.RESEND_TO_EMAIL?.trim()

      if (!recipient || !z.string().email().safeParse(recipient).success) {
        throw new Error('RESEND_TO_EMAIL must be a valid email address')
      }

      const emailResult = await getResend().emails.send({
        from: 'onboarding@resend.dev',
        to: recipient,
        subject: `New property lead — ${validatedData.firstName} ${validatedData.lastName}`,
        html: `
          <h2>New Property Lead</h2>
          <p><strong>Name:</strong> ${validatedData.firstName} ${validatedData.lastName}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Phone:</strong> ${validatedData.phone}</p>
          <p><strong>Property Address:</strong> ${validatedData.propertyAddress}</p>
          <p><strong>Property Type:</strong> ${validatedData.propertyType}</p>
          <p><strong>Additional Info:</strong> ${validatedData.message || 'None'}</p>
          <p><strong>Locale:</strong> ${validatedData.locale}</p>
          <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        `
      })

      console.log('Resend result:', JSON.stringify(emailResult))

      if (emailResult.error) {
        console.error('Resend error:', JSON.stringify(emailResult.error))
      } else {
        emailSent = true
      }
    } catch (emailError) {
      console.error('Failed to send email:', emailError)
      // Don't fail the request if email fails
    }

    return NextResponse.json({ success: true, leadId: lead.id, emailSent })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error },
        { status: 400 }
      )
    }

    console.error('Lead creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}