import { useState } from 'react'
import './AdminPage.css'

// Data contoh
const initialUsers = [
  { id: 1, name: 'Pengguna Contoh 1', email: 'contoh1@example.com', date: '3 Des 2026', active: true },
  { id: 2, name: 'Pengguna Contoh 2', email: 'contoh2@example.com', date: '11 Des 2026', active: true },
  { id: 3, name: 'Pengguna Contoh 3', email: 'contoh3@example.com', date: '19 Des 2026', active: false },
  { id: 4, name: 'Pengguna Contoh 4', email: 'contoh4@example.com', date: '26 Des 2026', active: true },
]

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')

  const keyword = search.trim().toLowerCase()
  const shown = users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(keyword))
  const activeCount = users.filter((u) => u.active).length

  const toggle = (id: number, active: boolean) => {
    if (!window.confirm(active ? 'Nonaktifkan akun ini?' : 'Aktifkan akun ini?')) return
    setUsers(users.map((u) => (u.id === id ? { ...u, active: !u.active } : u)))
  }

  return (
    <div className="content-page">
      <h1>Pengguna</h1>
      <p>{users.length} akun, {activeCount} aktif (data contoh).</p>

      <input
        type="search"
        aria-label="Cari pengguna"
        placeholder="Cari nama atau email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginTop: 16, padding: 10, width: '100%', maxWidth: 320 }}
      />

      <div className="content-grid">
        {shown.map((u) => (
          <div key={u.id} className="content-box">
            <h2>{u.name}</h2>
            <p>{u.email}</p>
            <p>Daftar: {u.date}</p>
            <p>Status: {u.active ? 'Aktif' : 'Nonaktif'}</p>
            <button type="button" className="content-save" onClick={() => toggle(u.id, u.active)}>
              {u.active ? 'Nonaktifkan' : 'Aktifkan'}
            </button>
          </div>
        ))}
        {shown.length === 0 && <p>Pengguna tidak ditemukan.</p>}
      </div>
    </div>
  )
}