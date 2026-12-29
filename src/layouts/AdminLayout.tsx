import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import './AdminLayout.css'

export default function AdminLayout() {
  return (
    <div className="admin">
      <Sidebar />

      <div>
        <Header />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}