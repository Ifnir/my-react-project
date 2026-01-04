import { supabase } from "./supabase.client"
import type { Booking } from "../types/booking.types"

// Get all bookings
export async function getBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from("rooms_schedule")
    .select("*")
    .order("booked_from", { ascending: true })

  if (error) throw error
  return data
}

// Create a booking
export async function createBooking(booking: Partial<Booking>) {
  const { data, error } = await supabase
    .from("rooms_schedule")
    .insert(booking)
    .select()
    .single()

  if (error) throw error
  return data
}


// Update a booking
export async function updateBooking(id: string, updates: Partial<Booking>) {
  const { data, error } = await supabase
    .from("rooms_schedule")
    .update(updates)
    .eq("id", id)

  if (error) throw error
  return data
}

// Delete a booking
export async function deleteBooking(id: string) {
  const { data, error } = await supabase
    .from("rooms_schedule")
    .delete()
    .eq("id", id)

  if (error) throw error
  return data
}

// Check for booking conflicts
export async function checkBookingConflict(
  room: string,
  start: string,
  end: string
) {
  const { data, error } = await supabase
    .from("rooms_schedule")
    .select("id")
    .eq("room_number", room)
    .lt("booked_from", end)
    .gt("booked_to", start)

  if (error) throw error

  return data.length > 0
}

