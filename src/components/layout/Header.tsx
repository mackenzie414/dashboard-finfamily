import { useLocation } from 'react-router-dom'
import { ChevronDown, User } from 'lucide-react'
import './Header.css'

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/konten': 'Konten',
  '/faq': 'FAQ',
  '/galeri': 'Galeri',
  '/pesan': 'Pesan',
  '/umpan-balik': 'Umpan Balik',
}

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="header">
      <p className="breadcrumb">
        Panel FinFamily / <strong>{titles[pathname] ?? 'Dashboard'}</strong>
      </p>

      <div className="header-user">
        <span className="header-role">Admin</span>
        <span className="header-avatar">
          <User size={16} aria-hidden="true" />
        </span>
        <span className="header-name">
          Ilyoso <ChevronDown size={14} aria-hidden="true" />
        </span>
      </div>
    </header>
  )
}