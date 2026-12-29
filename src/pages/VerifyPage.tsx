import AuthLayout from '../layouts/AuthLayout'
import OtpForm from '../features/auth/components/OtpForm'

export default function VerifyPage() {
  return (
    <AuthLayout
      title="Lindungi akses ke panel"
      description="Verifikasi dua langkah wajib untuk akun Super Admin sebelum masuk ke panel."
    >
      <OtpForm />
    </AuthLayout>
  )
}