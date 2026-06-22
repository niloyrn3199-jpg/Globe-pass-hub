import { NextRequest, NextResponse } from 'next/server'

interface LeadData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  dateOfBirth: string
  nationality: string
  passportNumber: string
  passportExpiry: string
  passportCountry: string
  purposeOfTravel: string
  arrivalDate: string
  departureDate?: string
  processingSpeed: string
}

export async function POST(request: NextRequest) {
  try {
    const data: LeadData = await request.json()

    const requiredFields = [
      'firstName', 'lastName', 'email', 'dateOfBirth', 'nationality',
      'passportNumber', 'passportExpiry', 'passportCountry',
      'purposeOfTravel', 'arrivalDate', 'processingSpeed',
    ]

    for (const field of requiredFields) {
      if (!data[field as keyof LeadData]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }

    const leadId = `LEAD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    const leadRecord = {
      id: leadId,
      ...data,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    }

    // Log the submission (in production, save to database or send via email)
    console.log('New lead submission:', leadRecord)

    // TODO: Add your preferred integration:
    // - SendGrid email
    // - Webhook (Zapier, Make, etc.)
    // - Database (Supabase, etc.)

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully',
      referenceId: leadId,
    })
  } catch (error) {
    console.error('Lead submission error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
