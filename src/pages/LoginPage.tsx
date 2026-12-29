import AuthLayout from '../layouts/AuthLayout'
import LoginForm from '../features/auth/components/LoginForm'

export default function LoginPage() {
  return (
    <AuthLayout
      title="Kelola website FinFamily"
      description="Satu tempat untuk mengelola konten, pesan, dan informasi website FinFamily."
    >
      <LoginForm />
    </AuthLayout>
  )
}