import { useState } from 'react'
import './AdminPage.css'

// Data contoh: 8 pesan, 3 belum dibalas
const texts = [
  'Kapan aplikasinya tersedia di Play Store?',
  'Apakah FinFamily bisa dipakai tanpa keluarga?',
  'Bagaimana cara mengundang pasangan?',
  'Apakah tersedia untuk iPhone?',
  'Data keuangan saya disimpan di mana?',
  'Apakah anak perlu akun sendiri?',
  'Bisa mengatur anggaran bulanan?',
  'Tampilannya bagus, ditunggu rilisnya.',
]

const initialMessages = texts.map((text, i) => ({
  id: i + 1,
  name: `Pengirim Contoh ${i + 1}`,
  email: `contoh${i + 1}@example.com`,
  text,
  replied: i >= 3,
}))

export default function MessagePage() {
  const [messages, setMessages] = useState(initialMessages)
  const [selectedId, setSelectedId] = useState(1)

  const message = messages.find((m) => m.id === selectedId) ?? messages[0]
  const waiting = messages.filter((m) => !m.replied).length

  const toggleReplied = () => {
    setMessages(messages.map((m) => (m.id === message.id ? { ...m, replied: !m.replied } : m)))
  }

  return (
    <div className="content-page">
      <h1>Pesan</h1>
      <p>{messages.length} pesan, {waiting} menunggu balasan (data contoh).</p>

      <div className="content-grid">
        <div className="content-box">
          {messages.map((m) => (
            <button
              key={m.id}
              type="button"
              className={m.id === message.id ? 'content-item active' : 'content-item'}
              onClick={() => setSelectedId(m.id)}
            >
              {m.name} {!m.replied && '•'}
            </button>
          ))}
        </div>

        <div className="content-box">
          <h2>{message.name}</h2>
          <p>{message.email}</p>
          <div>{message.text}</div>
          <p>Status: {message.replied ? 'Sudah dibalas' : 'Menunggu balasan'}</p>
          <a href={`mailto:${message.email}`}>Balas lewat email</a>
          <button type="button" className="content-save" onClick={toggleReplied}>
            {message.replied ? 'Tandai belum dibalas' : 'Tandai sudah dibalas'}
          </button>
        </div>
      </div>
    </div>
  )
}