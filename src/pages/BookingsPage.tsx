import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getBookings } from "../api/bookings.api"
import type { Booking } from "../types/booking.types"
import { useAuth } from "../auth/AuthProvider"

import { Calendar, dateFnsLocalizer } from "react-big-calendar"
import { format, startOfWeek, getDay, parseISO } from "date-fns"
import { enUS } from "date-fns/locale/en-US"

import { BookingModal } from "../components/BookingModal"

import "react-big-calendar/lib/css/react-big-calendar.css"

const localizer = dateFnsLocalizer({
  format,
  parse: parseISO,
  startOfWeek,
  getDay,
  locales: { "en-US": enUS },
})

export function BookingsPage() {
  const { user } = useAuth()
  const [slot, setSlot] = useState<{ start: Date; end: Date } | null>(null)

  const {
    data: bookings,
    isLoading,
    error,
  } = useQuery<Booking[]>({
    queryKey: ["bookings"],
    queryFn: getBookings,
    staleTime: 1000 * 60,
    retry: 2,
    refetchOnWindowFocus: false,
  })

  if (isLoading) return <p className="p-4">Loading...</p>
  if (error) return <p className="p-4">Error loading bookings</p>

  const events = (bookings ?? []).map((b) => ({
    id: b.id,
    title: b.description || `Room ${b.room_number}`,
    start: new Date(b.booked_from),
    end: new Date(b.booked_to),
    resource: b,
  }))

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-green-300">
        Room Scheduler
      </h1>

      <Calendar
        localizer={localizer}
        events={events}
        selectable={!!user}
        onSelectSlot={(slotInfo) => {
          if (user) {
            setSlot({
              start: slotInfo.start,
              end: slotInfo.end,
            })
          }
        }}
        startAccessor="start"
        endAccessor="end"
        views={["month", "week", "day", "agenda"]}
        popup
        style={{ height: "75vh" }}
        eventPropGetter={() => ({
          style: {
            backgroundColor: "#f97316",
            color: "black",
            borderRadius: "6px",
          },
        })}
      />

      {slot && (
        <BookingModal
          start={slot.start}
          end={slot.end}
          onClose={() => setSlot(null)}
        />
      )}
    </div>
  )
}
