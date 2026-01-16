import type { Inventory } from "@/types/inventory.types";
import { supabase } from "./supabase.client";
// 1. Fjern 'typeof'. Importér både schemaet og typen.
import { type InventoryFormValues } from "@/lib/schemas/inventory.schema";

// 2. Brug 'InventoryFormValues' som typen for dine input-parametre
export async function createInventoryItem(values: InventoryFormValues): Promise<any> {
  const { data, error } = await supabase
    .from("inventory")
    .insert([values])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getInventoryItems(organizationId: string): Promise<Inventory[]> {
  let query = supabase
    .from("inventory")
    .select(`
      *,
      organizations (
        name
      )
    `)
    .order("name", { ascending: true });

    if (organizationId && organizationId.trim() !== "" && organizationId !== "all") {
        query = query.eq("organization_id", organizationId)
    }

    const { data, error } = await query

    if (error) throw error
    return data
}

export async function updateInventoryItem(id: string, updates: Partial<InventoryFormValues>) {
  const { data, error } = await supabase
    .from("inventory")
    .update(updates)
    .eq("id", id);

  if (error) throw error;
  return data;
}

export async function deleteInventoryItem(id: string) {
  const { data, error } = await supabase
    .from("inventory")
    .delete()
    .eq("id", id);

  if (error) throw error;
  return data;
}