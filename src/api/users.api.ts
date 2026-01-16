import { supabase } from "./supabase.client"
import type { User } from "@/types/user.types"

export async function getUsers(organizationId: any): Promise<User[]> {
  let query = supabase
    .from("customers")
    .select(`
      *,
      organizations (
        name
      )
    `)
    .order("created_at", { ascending: false });

    if (organizationId != null) {
        query = query.eq("organization_id", organizationId)
    }

  const { data, error } = await query

  if (error) throw error
  return data
}