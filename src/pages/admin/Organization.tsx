import { useOrganizations } from "@/hooks/useOrganization";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function OrganizationTable({ activeSection }: { activeSection: string }) {
  const orgsQuery = useOrganizations();
  const orgs = orgsQuery?.data;
  const loading = orgsQuery?.isLoading ?? false;

  return (
    <>
      {activeSection === "organization" && (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="w-12">&nbsp;</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading || !orgs ? (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-10">
                Loading...
              </TableCell>
            </TableRow>
          ) : orgs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-10">
                No organizations found
              </TableCell>
            </TableRow>
          ) : (
            orgs.map((org) => (
              <TableRow key={org.id}>
                <TableCell className="font-medium">{org.name}</TableCell>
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
    </div>
      )}
    </>
  );
}