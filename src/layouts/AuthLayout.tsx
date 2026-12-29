import type { ReactNode } from 'react'
import icon from '../assets/icon.png'
import './AuthLayout.css'

type Props = {
  title: string
  description: string
  children: ReactNode
}

export default function AuthLayout({ title, description, children }: Props) {
  return (
    <main className="auth">
      <section className="auth-hero">
        <p className="auth-brand">
          <img src={icon} alt="" /> FinFamily
        </p>
        <p className="auth-badge">AKSES INTERNAL</p>
        <h1>{title}</h1>
        <p className="auth-desc">{description}</p>
        <p className="auth-note">Ruang kerja tim FinFamily</p>
      </section>

      <section className="auth-card">{children}</section>
    </main>
  )
}