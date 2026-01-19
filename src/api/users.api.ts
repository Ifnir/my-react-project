import { supabase } from "./supabase.client"
import type { User } from "@/types/user.types"

export async function getUsers(organizationId: any): Promise<User[]> {
  // Vi kalder din RPC funktion
  const { data, error } = await supabase
    .rpc('get_all_users_admin');

  if (error) {
    console.error("Fejl ved hentning af brugere:", error.message);
    throw error;
  }

  // Hvis vi har et organizationId, filtrerer vi listen her
  if (organizationId) {
    return data.filter((user: any) => user.organization_id === organizationId);
  }

  console.log("Hentede brugere:", data);

  return data;
}

export async function createNewUser(values: any) {
  const { data, error } = await supabase.rpc('create_user_with_profile', {
    p_email: values.email,
    p_password: values.password,
    p_role: values.role,
    // Hvis organization_id er tom (""), send null i stedet for
    p_org_id: values.organization_id || null
  });

  if (error) {
    console.error("RPC Error:", error);
    throw error;
  }
  return data;
}