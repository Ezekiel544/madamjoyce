import { NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req) {
  try {
    const { firstName, email } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      )
    }

    const API_KEY = process.env.MAILCHIMP_API_KEY
    const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID
    const SERVER = process.env.MAILCHIMP_SERVER_PREFIX

    if (!API_KEY || !AUDIENCE_ID || !SERVER) {
      console.error('Missing Mailchimp environment variables')
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      )
    }

    const emailHash = crypto
      .createHash('md5')
      .update(email.toLowerCase())
      .digest('hex')

    const mcRes = await fetch(
      `https://${SERVER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members/${emailHash}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email_address: email,
          status_if_new: 'pending',
          status: 'pending',
          merge_fields: {
          FNAME: firstName || '',
          ADDRESS: {
            addr1: 'N/A',
            city: 'N/A',
            state: 'N/A',
            zip: '00000',
            country: 'US',
          },
        },
          tags: ['BTS Drop', 'Purple Couch Audience', 'Shoot Campaign'],
        }),
      }
    )

    const mcData = await mcRes.json()

    if (!mcRes.ok) {
      console.error('Mailchimp error:', mcData)
      if (mcData.title === 'Member Exists') {
        return NextResponse.json({ success: true })
      }
      return NextResponse.json(
        { error: 'Could not subscribe. Please try again.' },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true })

  } catch (err) {
    console.error('Subscribe route error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
