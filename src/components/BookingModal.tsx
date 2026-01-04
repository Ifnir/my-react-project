// src/components/BookingModal.tsx
import { useState } from "react"
import { useAuth } from "../auth/AuthProvider"
import { useCreateBooking } from "../hooks/useCreateBooking"
import { useProfile } from "../hooks/useProfile"
import { checkBookingConflict } from "../api/bookings.api"

type Props = {
  start: Date
  end: Date
  onClose: () => void
}

export function BookingModal({ start, end, onClose }: Props) {
  const { user } = useAuth()
  const { data: profile } = useProfile() // ✅ MOVE HERE
  const { mutate, isPending } = useCreateBooking()

  const [room, setRoom] = useState("")
  const [description, setDescription] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!user || !profile) return

    const conflict = await checkBookingConflict(
    room,
    start.toISOString(),
    end.toISOString()
  )

  if (conflict) {
    alert("This room is already booked for that time range")
    return
  }

    mutate(
      {
        room_number: room,
        booked_from: start.toISOString(),
        booked_to: end.toISOString(),
        user_booked_by: user.id,
        organization_id: profile.organization_id,
        who_booked: user.email,
        description,
      },
      {
        onError: (error: any) => {
            if (error.message.includes("overlapping")) {
                alert("This booking overlaps with an existing booking.")
            } else {
              alert(error.message)
            }
        },
        onSuccess: () => {
          onClose()
        },
      }
    )
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-black border-2 border-orange-500 p-6 rounded-lg w-96 text-green-300"
      >
        <h2 className="text-xl font-bold mb-4">New Booking</h2>

        <label className="block mb-2">Room</label>
        <input
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="w-full mb-3 p-2 bg-black border border-orange-500 rounded"
          required
        />

        <label className="block mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-4 p-2 bg-black border border-orange-500 rounded"
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-orange-400 hover:underline"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="bg-green-700 px-4 py-2 rounded font-bold hover:bg-green-600"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  )
}
