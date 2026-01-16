export type Booking = {
  id: string
  room_number: string
  booked_from: string
  booked_to: string
  organization_id: string
  user_booked_by: string
  door_code?: string
  description?: string
  who_booked?: string
  created_at: string
  updated_at: string
  approved?: boolean
}
