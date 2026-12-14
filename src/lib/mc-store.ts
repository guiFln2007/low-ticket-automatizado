import { readFile, writeFile, mkdir } from 'fs/promises'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const CLICKS_FILE = path.join(DATA_DIR, 'mc-clicks.json')

export type McClick = {
  keyword: string
  ts: string
  ip?: string
  ua?: string
}

export type McStats = {
  keyword: string
  cliques: number
  cliquesHoje: number
}

async function ensureDir() {
  await mkdir(DATA_DIR, { recursive: true })
}

async function readClicks(): Promise<McClick[]> {
  try {
    const raw = await readFile(CLICKS_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

async function writeClicks(clicks: McClick[]) {
  await ensureDir()
  await writeFile(CLICKS_FILE, JSON.stringify(clicks), 'utf-8')
}

export async function recordClick(keyword: string, ip?: string, ua?: string) {
  const clicks = await readClicks()
  clicks.push({ keyword, ts: new Date().toISOString(), ip, ua })
  await writeClicks(clicks)
}

export async function getStats(): Promise<{ keywords: McStats[]; totalHoje: number; totalAll: number }> {
  const clicks = await readClicks()
  const today = new Date().toISOString().slice(0, 10)

  const map = new Map<string, { total: number; hoje: number }>()
  let totalHoje = 0

  for (const c of clicks) {
    const entry = map.get(c.keyword) || { total: 0, hoje: 0 }
    entry.total++
    if (c.ts.slice(0, 10) === today) {
      entry.hoje++
      totalHoje++
    }
    map.set(c.keyword, entry)
  }

  const keywords: McStats[] = Array.from(map.entries())
    .map(([keyword, { total, hoje }]) => ({ keyword, cliques: total, cliquesHoje: hoje }))
    .sort((a, b) => b.cliques - a.cliques)

  return { keywords, totalHoje, totalAll: clicks.length }
}

export async function getClicksRaw(): Promise<McClick[]> {
  return readClicks()
}
