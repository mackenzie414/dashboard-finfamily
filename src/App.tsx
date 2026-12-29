import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import LoginPage from './pages/LoginPage'
import VerifyPage from './pages/VerifyPage'
import DashboardPage from './pages/DashboardPage'
import FaqPage from './pages/FaqPage'
import MessagePage from './pages/MessagePage'
import DeleteAccountPage from './pages/DeleteAccountPage'
import UsersPage from './pages/UsersPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verifikasi" element={<VerifyPage />} />

      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/pesan" element={<MessagePage />} />
        <Route path="/hapus-akun" element={<DeleteAccountPage />} />
        <Route path="/pengguna" element={<UsersPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}