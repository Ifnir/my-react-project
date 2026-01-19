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

export async function updateOrganization(id: string, updates: Partial<{ name: string }>) {
  const { data, error } = await supabase
    .from("organizations")
    .update(updates)
    .eq("id", id);

  if (error) throw error;
  return data;
}

export async function createOrganization(name: string) {
  const { data, error } = await supabase
    .from("organizations")
    .insert([{ name }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteOrganization(id: string) {
  const { data, error } = await supabase
    .from("organizations")
    .delete()
    .eq("id", id);

  if (error) throw error;
  return data;
}