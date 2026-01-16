import { useQuery } from "@tanstack/react-query"
import { supabase } from "../api/supabase.client"
import type { Booking } from "../types/booking.types"
import { useProfile } from "../hooks/useProfile"

export function useAdminBookings(organizationId?: string | null) {
  const { data: profile, isLoading } = useProfile()
  
    if (isLoading || !profile) return null

  return useQuery<Booking[]>({
    queryKey: ["admin-bookings", organizationId],
    queryFn: async () => {
      let query = supabase
        .from("rooms_schedule")
        .select("*")
        .order("booked_from", { ascending: false })


        if (organizationId != null) {
          query = query.eq("organization_id", organizationId ?? profile.organization_id)
        }

      const { data, error } = await query

      if (error) throw error
      return data
    },
  })
}
