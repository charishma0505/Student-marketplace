'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ChatListPage() {
  const [rooms, setRooms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/chat').then(r => r.json()).then(d => {
      setRooms(d.rooms || [])
      setLoading(false)
    })
  }, [])

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold">Messages</h1>
        <p className="text-vault-muted text-sm mt-1">Your conversations</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="card h-16 rounded-xl animate-pulse" />)}
        </div>
      ) : rooms.length === 0 ? (
        <div className="card p-12 rounded-xl text-center">
          <div className="text-5xl mb-4">💬</div>
          <p className="text-vault-muted">No messages yet. Start chatting with sellers!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {rooms.map((room: any) => {
            const lastMsg = room.messages?.[0]
            return (
              <Link key={room.id} href={`/dashboard/chat/${room.id}`}
                className="card card-hover p-4 rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold flex-shrink-0">
                  💬
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">Room {room.id.slice(0, 8)}...</div>
                  {lastMsg && (
                    <div className="text-xs text-vault-muted truncate">
                      {lastMsg.sender?.name}: {lastMsg.content}
                    </div>
                  )}
                </div>
                <div className="text-xs text-vault-muted flex-shrink-0">
                  {room.messages?.[0] ? new Date(room.messages[0].createdAt).toLocaleDateString() : ''}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
