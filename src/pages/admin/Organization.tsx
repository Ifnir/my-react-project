import { useCreateOrganization, useDeleteOrganization, useOrganizations, useUpdateOrganization } from "@/hooks/useOrganization";
import { Form, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { organizationSchema, type OrganizationFormValues } from "@/lib/schemas/organization.schema";
import { FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { zodResolver } from "@hookform/resolvers/zod";

export function OrganizationForm({
  onSuccess,
  initialData
} : {
  onSuccess: () => void;
  defaultOrgId?: string;
  initialData?: OrganizationFormValues & { id?: string };
}) {
  // Formularlogik til oprettelse af organisation går her
  const isEditing = !!initialData;
  const createMutation = useCreateOrganization();
  const updateMutation = useUpdateOrganization();

  const form = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: { name: "" } // Start altid tomt
  });

  // Synkroniser formularen når initialData ændrer sig (vigtigt!)
  useEffect(() => {
    if (initialData) {
      form.reset({ name: initialData.name });
    } else {
      form.reset({ name: "" });
    }
  }, [initialData, form]);

  async function onSubmit(values: OrganizationFormValues) {
  try {
    if (isEditing && initialData?.id) {
      // Her sender vi eksplicit ID'et med
      await updateMutation.mutateAsync({ 
        id: initialData.id, 
        name: values.name 
      });
    } else {
      await createMutation.mutateAsync(values.name);
    }
    onSuccess();
    form.reset(); // Ryd formularen efter succes
  } catch (error) {
    console.error(error);
  }
}

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem>
            <FormLabel>Navn</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
          </FormItem>
        )} />

        <Button type="submit">{isEditing ? "Opdater Organisation" : "Opret Organisation"}</Button>
      </form>
    </Form>
  );
}

export default function OrganizationTable({ activeSection }: { activeSection: string }) {
  const orgsQuery = useOrganizations();
  const [editingItem, setEditingItem] = useState<OrganizationFormValues & { id: string } | null>(null);
  const deleteMutation = useDeleteOrganization();
  const orgs = orgsQuery?.data;
  const loading = orgsQuery?.isLoading ?? false;

  const handleEdit = (org: any) => {
  setEditingItem({
    id: org.id,
    name: org.name,
  });
};

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Er du sikker på, at du vil slette "${name}"?`)) return;
    try {
      await deleteMutation.mutateAsync(id);
    } catch (error) {
      console.error("Fejl ved sletning af organisation:", error);
      alert("Der opstod en fejl under sletning af organisationen.");
    }
  }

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
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(org)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600"
                        onClick={() => handleDelete(org.id, org.name)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
      )}
      <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
        <DialogContent className="sm:max-w-[425px] bg-white">
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit Organization" : "Add Organization"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <OrganizationForm
              onSuccess={() => setEditingItem(null)}
              initialData={editingItem || undefined}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}