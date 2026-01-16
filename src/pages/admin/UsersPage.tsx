import { useUsers } from "@/hooks/useUsers";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";

export function UsersPage({ activeSection, selectedOrgId }: { activeSection: string | null; selectedOrgId: string | null }) {
    const UserQuery = useUsers(selectedOrgId || null);
    const users = UserQuery?.data;
    const usersLoading = UserQuery?.isLoading ?? false;

  return (
    <>
    {activeSection === "users" && (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Full Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Organization</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usersLoading ? (
            <TableRow><TableCell colSpan={4} className="text-center py-10">Loading...</TableCell></TableRow>
          ) : (
            users?.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.full_name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="text-muted-foreground">{user.organizations?.name || "Ingen organisation"}</TableCell>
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
  );
}