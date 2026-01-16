import { useAdminBookings } from "../../hooks/useAdminBookings"

type Props = {
  organizationId: string | null
}

export function RecentBookings({ organizationId }: Props) {
const bookings = useAdminBookings(organizationId)?.data ?? []

  return (
    <div className="border border-orange-500 rounded p-4 bg-white">
      <h2 className="font-bold text-green-300 mb-3">
        Recent bookings
      </h2>

      <ul className="space-y-2">
        {bookings?.slice(0, 5).map(b => (
          <li key={b.id} className="text-sm text-green-400">
            Room {b.room_number} — {b.who_booked}
          </li>
        ))}
      </ul>
    </div>
  )
}
