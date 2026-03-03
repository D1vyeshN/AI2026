import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { DashboardContent } from '@/components/auth/DashboardContent'

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
