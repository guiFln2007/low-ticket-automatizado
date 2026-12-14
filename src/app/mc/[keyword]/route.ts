import { NextRequest, NextResponse } from 'next/server'
import { recordClick } from '@/lib/mc-store'

export async function GET(req: NextRequest, { params }: { params: Promise<{ keyword: string }> }) {
  const { keyword } = await params
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || undefined
  const ua = req.headers.get('user-agent') || undefined

  // Record click in background (don't block redirect)
  recordClick(keyword, ip, ua).catch(() => {})

  // Redirect to main page with keyword as UTM
  const url = new URL('/', req.url)
  url.searchParams.set('ref', keyword)
  return NextResponse.redirect(url, 302)
}
