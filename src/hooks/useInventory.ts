import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { createInventoryItem, deleteInventoryItem, getInventoryItems, updateInventoryItem } from "@/api/inventory.api";
import { toast } from "sonner"; // Eller hvad du bruger til beskeder
import { useProfile } from "./useProfile";
import type { InventoryFormValues } from "@/lib/schemas/inventory.schema";

export function useCreateInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createInventoryItem,
    onSuccess: () => {
      // Invaliderer cachen så listen opdateres med det samme
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      toast.success("Varen er blevet oprettet");
    },
    onError: (error: any) => {
      toast.error("Der skete en fejl: " + error.message);
    }
  });
}

export function useGetInventoryItems(organization_id?: string | null) {
  const { data: profile, isLoading: isLoading } = useProfile();
  
    if (isLoading || !profile) return null

    return useQuery({
      queryKey: ["inventory", organization_id, profile?.organization_id],
      enabled: !!profile,
      queryFn: () => {
        // Logik: Hvis organizationId er specifikt sat (fra dropdown), brug det.
        // Ellers fald tilbage til profilens egen org.
        return getInventoryItems(organization_id !== undefined ? organization_id : profile!.organization_id);
      }
    })
}

export function useDeleteInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteInventoryItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      toast.success("Varen blev slettet");
    },
    onError: (error: any) => {
      toast.error("Kunne ikke slette: " + error.message);
    }
  });
}

export function useUpdateInventoryItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...updates }: { id: string } & Partial<InventoryFormValues>) => {
      return updateInventoryItem(id, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      toast.success("Varen blev opdateret");
    },
    onError: (error: any) => {
      toast.error("Kunne ikke opdatere varen: " + error.message);
    }
  });
}