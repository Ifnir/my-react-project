import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, MoreHorizontal, Edit, Trash } from "lucide-react";
import { inventorySchema, type InventoryFormValues } from "@/lib/schemas/inventory.schema";
import { useCreateInventoryItem, useDeleteInventoryItem, useGetInventoryItems, useUpdateInventoryItem } from "@/hooks/useInventory";
import { useProfile } from "@/hooks/useProfile";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function InventoryForm({ 
  onSuccess, 
  defaultOrgId,
  initialData 
}: { 
  onSuccess: () => void; 
  defaultOrgId: string;
  initialData?: InventoryFormValues & { id?: string };
}) {
  const createMutation = useCreateInventoryItem();
  const updateMutation = useUpdateInventoryItem(); // Du skal lave denne i dine hooks
  const isEditing = !!initialData;
  
  const form = useForm<InventoryFormValues>({
  resolver: zodResolver(inventorySchema) as any,
  defaultValues: initialData ? {
    name: initialData.name,
    quantity: initialData.quantity,
    category: initialData.category,
    place: initialData.place,
    organization_id: initialData.organization_id,
    user_id: initialData.user_id,
  } : {
    name: "",
    quantity: 0,
    category: "",
    place: "",
    organization_id: defaultOrgId,
    user_id: "", 
  },
});

  async function onSubmit(values: InventoryFormValues) {
    try {
      if (isEditing && initialData?.id) {
        // Vi sender ID med til opdatering
        await updateMutation.mutateAsync({ id: initialData.id, ...values });
      } else {
        await createMutation.mutateAsync(values);
      }
      onSuccess();
    } catch (error) {
      console.error("Fejl:", error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Varenavn</FormLabel>
              <FormControl><Input placeholder="F.eks. iPhone 15 Case" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Antal</FormLabel>
                <FormControl><Input type="number" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={form.control}
            name="category" // Sørg for at 'category' findes i dit Zod schema
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Vælg kategori" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="elektronik">Elektronik</SelectItem>
                    <SelectItem value="bøger">Bøger</SelectItem>
                    <SelectItem value="klæder">Klæder</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={form.control}
            name="place"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Placering</FormLabel>
                <FormControl><Input placeholder="F.eks. Lager 1" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" className="w-full">
          {(createMutation.isPending || updateMutation.isPending) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Gem ændringer" : "Opret vare"}
        </Button>
      </form>
    </Form>
  );
}

export function InventoryList({ activeSection, organizationId }: { activeSection: string; organizationId: string | null }) {
  const inventoryItems = useGetInventoryItems(organizationId);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const deleteMutation = useDeleteInventoryItem();
  const profile = useProfile();

  const handleDelete = async (id: string) => {
    if (window.confirm("Er du sikker på, at du vil slette denne vare?")) {
      await deleteMutation.mutateAsync(id);
    }
  };

  const handleEdit = (item: any) => {
    const formValues: InventoryFormValues = {
      ...item,
      user_id: item.user_id || profile?.data?.id || "",
    };
    setEditingItem(formValues);
  }

  return (
    <>
    {activeSection === "inventory" && (
    <Table> 
        <TableHeader>
            <TableRow>
                <TableHead>Varenavn</TableHead>
                <TableHead>Antal</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Placering</TableHead>
                <TableHead className="w-12"></TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {inventoryItems?.isLoading ? (
                <TableRow>
                    <TableCell colSpan={2} className="text-center py-10">
                        Indlæser...
                    </TableCell>
                </TableRow>
            ) : (
                inventoryItems?.data?.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>{item.place}</TableCell>
                        <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Handlinger</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <Edit className="mr-2 h-4 w-4" /> Rediger
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-600 focus:text-red-600" 
                              onClick={() => handleDelete(item.id)}
                            >
                              <Trash className="mr-2 h-4 w-4" /> Slet vare
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                ))
            )}
        </TableBody>
    </Table>
    )}
     {/* MODAL TIL REDIGERING */}
      <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle>Rediger vare</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <InventoryForm 
              initialData={editingItem} 
              defaultOrgId={editingItem.organization_id} 
              onSuccess={() => setEditingItem(null)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}