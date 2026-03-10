'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ListingImage } from '@/components/ui/ListingImage'

export default function SalesHistoryPage() {
  const { data: session } = useSession()
  const [sales, setSales] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!session) return
    fetch('/api/purchases?type=seller')
      .then(r => r.json())
      .then(data => {
        const confirmed = (data.purchases || []).filter((p: any) => p.status === 'CONFIRMED')
        setSales(confirmed)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [session])

  const filtered = sales.filter(s =>
    s.listing?.title?.toLowerCase().includes(search.toLowerCase()) ||
    s.buyer?.name?.toLowerCase().includes(search.toLowerCase())
  )

  const totalEarnings = sales.reduce((sum: number, s: any) => sum + (s.price || 0), 0)

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-display text-3xl font-bold">Sales History</h1>
        <p className="text-vault-muted text-sm mt-1">{sales.length} total sales</p>
      </div>

      {/* Total earnings card */}
      {sales.length > 0 && (
        <div style={{ background: '#ffffff', border: '1.5px solid #ede8e2', borderRadius: 14, padding: '18px 24px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: '#a89d93', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Total Earnings</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)', background: 'linear-gradient(135deg, #f97316, #fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ₹{totalEarnings.toLocaleString()}
            </div>
          </div>
          <div style={{ fontSize: '2.5rem' }}>💰</div>
        </div>
      )}

      {/* Search */}
      <input
        className="input"
        placeholder="Search by item or buyer name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      {/* List */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="card h-16 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#a89d93' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>📭</div>
          <p style={{ fontSize: '0.95rem' }}>
            {search ? 'No sales match your search.' : 'No confirmed sales yet.'}
          </p>
          {!search && (
            <Link href="/dashboard/listings" style={{ color: '#f97316', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', marginTop: 8, display: 'inline-block' }}>
              Go to My Listings →
            </Link>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((s: any) => (
            <Link key={s.id} href={`/marketplace/${s.listing?.id}`}
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 12, background: '#ffffff', border: '1.5px solid #ede8e2', textDecoration: 'none', transition: 'border-color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(234,88,12,0.3)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#ede8e2'}
            >
              {/* Image */}
              <div style={{ width: 48, height: 48, borderRadius: 10, overflow: 'hidden', flexShrink: 0, background: '#f5f0eb' }}>
                <ListingImage src={s.listing?.images?.[0]} alt="" title={s.listing?.title} category={s.listing?.category} size="sm" />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: '#1a1a2e', fontSize: '0.88rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {s.listing?.title}
                </div>
                <div style={{ color: '#92817a', fontSize: '0.75rem', marginTop: 2 }}>
                  Sold to <span style={{ fontWeight: 600, color: '#574f4a' }}>{s.buyer?.name}</span>
                </div>
                <div style={{ color: '#b8a99a', fontSize: '0.7rem', marginTop: 1 }}>
                  {new Date(s.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>

              {/* Price */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ color: '#f97316', fontWeight: 700, fontSize: '0.95rem' }}>₹{s.price?.toLocaleString()}</div>
                <div style={{ fontSize: '0.68rem', padding: '2px 8px', borderRadius: 99, background: 'rgba(34,197,94,0.1)', color: '#22c55e', marginTop: 4, display: 'inline-block' }}>
                  Sold
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
