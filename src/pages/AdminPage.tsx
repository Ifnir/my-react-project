import { useProfile } from "../hooks/useProfile"

export function AdminDashboard() {
  const { data: profile } = useProfile()

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-sm text-gray-500">
        Organization: {profile?.organization_id}
      </p>
    </div>
  )
}
