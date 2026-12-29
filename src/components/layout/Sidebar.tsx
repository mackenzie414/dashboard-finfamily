import { NavLink } from 'react-router-dom'
import {
  ChartColumn,
  CircleHelp,
  FileText,
  Image,
  LayoutGrid,
  Mail,
} from 'lucide-react'
import icon from '../../assets/icon.png'
import './Sidebar.css'

const menus = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/konten', label: 'Konten', icon: FileText },
  { to: '/faq', label: 'FAQ', icon: CircleHelp },
  { to: '/galeri', label: 'Galeri', icon: Image },
  { to: '/pesan', label: 'Pesan', icon: Mail, count: 8 },
  { to: '/umpan-balik', label: 'Umpan Balik', icon: ChartColumn },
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