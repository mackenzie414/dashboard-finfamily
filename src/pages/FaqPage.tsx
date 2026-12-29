import { useState } from 'react'
import './AdminPage.css'

const initialFaqs = [
  { question: 'Apakah FinFamily gratis?', answer: 'Isi jawaban dari desain.' },
  { question: 'Apakah bisa dipakai sendiri?', answer: 'Bisa, fitur keluarga bersifat opsional.' },
  { question: 'Apakah anak bisa melihat keuangan orang tua?', answer: 'Tidak. Anak hanya melihat jatah dan transaksi pribadinya, dan bisa mencatat pengeluarannya sendiri.' },
  { question: 'Bagaimana cara menghapus akun?', answer: 'Isi jawaban dari desain.' },
]

export default function FaqPage() {
  const [faqs, setFaqs] = useState(initialFaqs)
  const [selected, setSelected] = useState(0)
  const [question, setQuestion] = useState(initialFaqs[0].question)
  const [answer, setAnswer] = useState(initialFaqs[0].answer)
  const [saved, setSaved] = useState(false)

  // selected === faqs.length berarti sedang menulis pertanyaan baru
  const isNew = selected === faqs.length

  const open = (list: typeof initialFaqs, index: number) => {
    setSelected(index)
    setQuestion(list[index]?.question ?? '')
    setAnswer(list[index]?.answer ?? '')
    setSaved(false)
  }

  const save = () => {
    if (!question.trim() || !answer.trim()) return
    const item = { question: question.trim(), answer: answer.trim() }
    setFaqs(isNew ? [...faqs, item] : faqs.map((f, i) => (i === selected ? item : f)))
    setSaved(true)
  }

  const remove = () => {
    if (!window.confirm('Hapus pertanyaan ini?')) return
    const next = faqs.filter((_, i) => i !== selected)
    setFaqs(next)
    open(next, 0)
  }

  return (
    <div className="content-page">
      <h1>FAQ</h1>
      <p>Kelola pertanyaan yang sering diajukan di website FinFamily.</p>

      <div className="content-grid">
        <div className="content-box">
          {faqs.map((f, i) => (
            <button
              key={i}
              type="button"
              className={i === selected ? 'content-item active' : 'content-item'}
              onClick={() => open(faqs, i)}
            >
              {f.question}
            </button>
          ))}
          <button type="button" className="content-save" onClick={() => open(faqs, faqs.length)}>
            + Tambah
          </button>
        </div>

        <div className="content-box">
          <h2>{isNew ? 'Pertanyaan baru' : 'Ubah pertanyaan'}</h2>
          <textarea
            aria-label="Pertanyaan"
            placeholder="Pertanyaan"
            rows={2}
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value)
              setSaved(false)
            }}
          />
          <textarea
            aria-label="Jawaban"
            placeholder="Jawaban"
            rows={5}
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value)
              setSaved(false)
            }}
          />
          <button type="button" className="content-save" onClick={save}>Simpan</button>
          {!isNew && (
            <button type="button" className="content-item" onClick={remove}>Hapus</button>
          )}
          {saved && <p role="status">Tersimpan sementara, website belum berubah (belum ada backend).</p>}
        </div>
      </div>
    </div>
  )
}