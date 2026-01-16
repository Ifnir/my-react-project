export type User = {
  id: string
  full_name: string
  email: string
  organization_id: string
  organizations?: {
    name: string;
  } | null;
  created_at: string
}