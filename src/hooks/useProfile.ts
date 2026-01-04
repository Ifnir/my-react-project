import { useQuery } from "@tanstack/react-query"
import { supabase } from "../api/supabase.client"

export function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .single()

      if (error) throw error
      return data
    },
  })
}
