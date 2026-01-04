import type { Profile } from "../types/profile.types"

export function isSuperAdmin(profile?: Profile | null) {
  return profile?.role === "super_admin"
}

export function isAdmin(profile?: Profile | null) {
  return profile?.role === "admin"
}
