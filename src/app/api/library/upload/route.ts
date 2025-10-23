import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // PDF upload endpoint will be implemented later
  return NextResponse.json({ message: 'PDF upload endpoint' })
}
