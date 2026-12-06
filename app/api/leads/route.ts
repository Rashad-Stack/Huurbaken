import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createLead } from '@/lib/lead-service'
import { leadSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = leadSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validation.error },
        { status: 400 }
      )
    }

    const lead = await createLead(validation.data)
    return NextResponse.json({ success: true, ...lead })
  } catch (error) {
    console.error('Lead creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}