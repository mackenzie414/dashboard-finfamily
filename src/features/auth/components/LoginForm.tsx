import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginForm.css'

export default function LoginForm() {
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // sementara langsung pindah, nanti diganti pemanggilan API
    navigate('/verifikasi')
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Masuk ke panel</h2>
      <p className="hint">Masukkan email dan password akun pengelola.</p>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="nama@finfamily.example"
        autoComplete="email"
        required
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />

      <button type="submit">Masuk</button>

      <p className="hint">Akun pengelola dibuat oleh Super Admin.</p>
      <p className="warning">5 kali gagal: akses dikunci sementara selama 15 menit.</p>
    </form>
  )
}