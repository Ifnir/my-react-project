export type Profile = {
  id: string
  email: string
  name: string
  role: "user" | "admin" | "super_admin"
  organization_id: string | null
}
