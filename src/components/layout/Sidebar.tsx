import { NavLink } from 'react-router-dom'
import { CircleHelp, LayoutGrid, Mail, Trash2, Users } from 'lucide-react'
import icon from '../../assets/icon.png'
import './Sidebar.css'

const menus = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/pengguna', label: 'Pengguna', icon: Users },
  { to: '/pesan', label: 'Pesan', icon: Mail, count: 8 },
  { to: '/faq', label: 'FAQ', icon: CircleHelp },
  { to: '/hapus-akun', label: 'Hapus Akun', icon: Trash2 },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-brand">
        <img src={icon} alt="" /> FinFamily
      </p>

      <p className="sidebar-title">PENGELOLAAN</p>

      <nav>
        {menus.map(({ to, label, icon: Icon, count }) => (
          <NavLink key={to} to={to} className="sidebar-link">
            <Icon size={16} aria-hidden="true" />
            {label}
            {count && <span className="sidebar-count">{count}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}