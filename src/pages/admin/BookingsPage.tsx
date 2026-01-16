import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAdminBookings } from "@/hooks/useAdminBookings";

export function BookingsPage({ activeSection, selectedOrgId, getStatusBadge }: { activeSection: string; selectedOrgId: string; getStatusBadge: (status: string) => string }) {
      // Hent rigtige bookings baseret på valgt org
  const bookingsQuery = useAdminBookings(selectedOrgId || null);
  const bookings = bookingsQuery?.data;
  const bookingsLoading = bookingsQuery?.isLoading ?? false;
    return (
      <>
      
        {/* DATA TABLE */}
              {activeSection === "bookings" && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookingsLoading ? (
                      <TableRow><TableCell colSpan={5} className="text-center py-10">Loading...</TableCell></TableRow>
                    ) : (
                      bookings?.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-medium">{b.who_booked}</TableCell>
                          <TableCell>{b.room_number}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(b.booked_from).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={getStatusBadge(b.approved ? 'confirmed' : 'pending')}>
                              {b.approved ? 'confirmed' : 'pending'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
                  )}
          </>
        )
    }