import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Program generation endpoint will be implemented later
  return NextResponse.json({ message: 'Program generation endpoint' })
}
