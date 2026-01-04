import { Navigate } from "react-router-dom"
import { useProfile } from "../hooks/useProfile"
import type { JSX } from "react"

type Props = {
  children: JSX.Element
}

export function AdminRoute({ children }: Props) {
  const { data: profile, isLoading, error } = useProfile()

  if (isLoading) return null
  if (error || !profile) return <Navigate to="/" replace />

  if (profile.role === "super_admin") return children
  if (profile.role === "admin") return children

  return <Navigate to="/" replace />
}
