import { NextRequest, NextResponse } from 'next/server'
import { getStats } from '@/lib/mc-store'

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'admin123'

export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${ADMIN_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const stats = await getStats()
  return NextResponse.json(stats)
}
