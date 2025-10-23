import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Library search endpoint will be implemented later
  return NextResponse.json({ message: 'Library search endpoint' })
}
