'use client'

import { useState, useEffect, useCallback } from 'react'

type McStats = {
  keywords: { keyword: string; cliques: number; cliquesHoje: number }[]
  totalHoje: number
  totalAll: number
}

export default function AdminPage() {
  const [secret, setSecret] = useState('')
  const [authed, setAuthed] = useState(false)
  const [stats, setStats] = useState<McStats | null>(null)
  const [error, setError] = useState('')

  const loadStats = useCallback(async (s: string) => {
    try {
      const res = await fetch('/api/mc', { headers: { Authorization: `Bearer ${s}` } })
      if (!res.ok) { setError('Senha incorreta'); setAuthed(false); return }
      const data = await res.json()
      setStats(data)
      setAuthed(true)
      setError('')
    } catch { setError('Erro ao carregar') }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('lt_admin_secret')
    if (saved) { setSecret(saved); loadStats(saved) }
  }, [loadStats])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem('lt_admin_secret', secret)
    loadStats(secret)
  }

  // Auto-refresh every 30s
  useEffect(() => {
    if (!authed) return
    const i = setInterval(() => loadStats(secret), 30000)
    return () => clearInterval(i)
  }, [authed, secret, loadStats])

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#060606', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Sora', sans-serif" }}>
        <form onSubmit={handleLogin} style={{ background: '#111', border: '1px solid #1a1a1a', borderRadius: 16, padding: '40px 36px', width: 360, textAlign: 'center' }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Admin</h1>
          <p style={{ fontSize: 13, color: '#555', marginBottom: 24 }}>lowticketautomatico.site</p>
          {error && <div style={{ color: '#ef4444', fontSize: 13, marginBottom: 16 }}>{error}</div>}
          <input
            type="password"
            placeholder="Senha admin"
            value={secret}
            onChange={e => setSecret(e.target.value)}
            style={{ width: '100%', background: '#0a0a0a', border: '1px solid #222', borderRadius: 10, padding: '14px 16px', color: '#fff', fontSize: 14, outline: 'none', marginBottom: 16, fontFamily: 'inherit' }}
          />
          <button type="submit" style={{ width: '100%', padding: '14px 0', background: '#FF6B00', border: 'none', borderRadius: 10, color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            Entrar
          </button>
        </form>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#060606', fontFamily: "'Sora', sans-serif", padding: '24px 32px', color: '#fff' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Admin Dashboard</h1>
          <p style={{ fontSize: 13, color: '#555', marginTop: 4 }}>lowticketautomatico.site</p>
        </div>
        <button
          onClick={() => { setAuthed(false); localStorage.removeItem('lt_admin_secret') }}
          style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #222', borderRadius: 8, color: '#666', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          Sair
        </button>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        <StatCard label="Cliques hoje" value={String(stats?.totalHoje ?? 0)} color="#FF6B00" icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        } />
        <StatCard label="Cliques total" value={String(stats?.totalAll ?? 0)} color="#8B5CF6" icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        } />
        <StatCard label="Keywords ativas" value={String(stats?.keywords?.length ?? 0)} color="#10B981" icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        } />
      </div>

      {/* ManyChat table */}
      <div style={{ background: '#111', border: '1px solid #1a1a1a', borderRadius: 14, padding: '24px 28px', marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>ManyChat</h2>
          <span style={{ fontSize: 12, color: '#555' }}>
            {stats?.totalHoje ?? 0} cliques hoje &nbsp;&middot;&nbsp; {stats?.totalAll ?? 0} cliques total
          </span>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['KEYWORD', 'CLIQUES HOJE', 'CLIQUES TOTAL'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #1a1a1a', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stats?.keywords && stats.keywords.length > 0 ? stats.keywords.map(k => (
              <tr key={k.keyword} style={{ borderBottom: '1px solid #0f0f0f' }}>
                <td style={{ padding: '12px', fontSize: 14, fontWeight: 600, color: '#fff' }}>/mc/{k.keyword}</td>
                <td style={{ padding: '12px', fontSize: 14, color: '#FF6B00', fontWeight: 700 }}>{k.cliquesHoje}</td>
                <td style={{ padding: '12px', fontSize: 14, color: '#888' }}>{k.cliques}</td>
              </tr>
            )) : (
              <tr><td colSpan={3} style={{ padding: 32, textAlign: 'center', color: '#333', fontSize: 13 }}>Nenhum clique registrado</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Links section */}
      <div style={{ background: '#111', border: '1px solid #1a1a1a', borderRadius: 14, padding: '24px 28px' }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Links ManyChat</h2>
        <p style={{ fontSize: 13, color: '#555', marginBottom: 16 }}>Use esses links no ManyChat. Cada clique e registrado automaticamente.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {['minerador', 'modelar', 'criativos', 'funil', 'escala'].map(kw => (
            <div key={kw} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#0a0a0a', borderRadius: 8, border: '1px solid #1a1a1a' }}>
              <code style={{ flex: 1, fontSize: 13, color: '#FF6B00', fontFamily: "'Space Mono', monospace" }}>
                lowticketautomatico.site/mc/{kw}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(`https://lowticketautomatico.site/mc/${kw}`)}
                style={{ padding: '6px 12px', background: 'rgba(255,107,0,.1)', border: '1px solid rgba(255,107,0,.2)', borderRadius: 6, color: '#FF6B00', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}
              >
                Copiar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, color, icon }: { label: string; value: string; color: string; icon: React.ReactNode }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #111 0%, #0d0d0d 100%)',
      border: '1px solid #1a1a1a', borderRadius: 14,
      padding: '20px 22px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 16, right: 16, width: 36, height: 36,
        borderRadius: 10, background: `${color}15`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', color, opacity: 0.8,
      }}>{icon}</div>
      <div style={{ fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
    </div>
  )
}
