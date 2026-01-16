import { supabase } from "./supabase.client"

export type Organization = {
  id: string
  name: string
}

export async function getOrganizations(): Promise<Organization[]> {
  const { data, error } = await supabase
    .from("organizations")
    .select("id, name")
    .order("name")

  if (error) throw error
  return data
}
