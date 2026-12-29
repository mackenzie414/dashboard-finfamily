import { useRef, useState } from 'react'
import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import './OtpForm.css'

const LENGTH = 6

export default function OtpForm() {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''))
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const code = digits.join('')

  const setDigit = (index: number, value: string) => {
    setDigits((prev) => prev.map((d, i) => (i === index ? value : d)))
  }

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    setDigit(index, digit)
    if (digit) inputs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault()
      setDigit(index - 1, '')
      inputs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH)
    if (!text) return
    setDigits(Array.from({ length: LENGTH }, (_, i) => text[i] ?? ''))
    inputs.current[Math.min(text.length, LENGTH - 1)]?.focus()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log(code) // nanti diganti pemanggilan API
  }

  return (
    <form className="otp-form" onSubmit={handleSubmit}>
      <h2>Verifikasi dua langkah</h2>
      <p className="hint">Masukkan 6 digit kode dari aplikasi autentikator.</p>

      <div className="otp-inputs" onPaste={handlePaste}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el
            }}
            value={digit}
            placeholder="–"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ke-${i + 1}`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>

      <button type="submit" disabled={code.length < LENGTH}>
        Verifikasi
      </button>

      <Link className="otp-back" to="/login">
        ← Kembali ke login
      </Link>
    </form>
  )
}