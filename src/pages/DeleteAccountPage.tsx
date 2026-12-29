import { useState } from 'react'
import './AdminPage.css'

// Data contoh
const initialRequests = [
  { id: 1, email: 'contoh1@example.com', date: '27 Des 2026', done: false },
  { id: 2, email: 'contoh2@example.com', date: '24 Des 2026', done: false },
  { id: 3, email: 'contoh3@example.com', date: '15 Des 2026', done: true },
]

export default function DeleteAccountPage() {
  const [requests, setRequests] = useState(initialRequests)
  const waiting = requests.filter((r) => !r.done).length

  const finish = (id: number) => {
    if (!window.confirm('Tandai permintaan ini selesai diproses?')) return
    setRequests(requests.map((r) => (r.id === id ? { ...r, done: true } : r)))
  }

  return (
    <div className="content-page">
      <h1>Hapus Akun</h1>
      <p>{requests.length} permintaan, {waiting} menunggu diproses (data contoh).</p>

      <div className="content-grid">
        {requests.map((r) => (
          <div key={r.id} className="content-box">
            <h2>{r.email}</h2>
            <p>Diminta: {r.date}</p>
            <p>Status: {r.done ? 'Selesai' : 'Menunggu'}</p>
            {!r.done && (
              <button type="button" className="content-save" onClick={() => finish(r.id)}>
                Tandai selesai
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}