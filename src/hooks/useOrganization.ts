import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createOrganization, deleteOrganization, getOrganizations, updateOrganization, type Organization } from "@/api/organizations.api"
import { useProfile } from "./useProfile"
import type { OrganizationFormValues } from "@/lib/schemas/organization.schema"
import { toast } from "sonner"

export function useOrganizations() {
  const { data: profile, isLoading } = useProfile()
  
  if (isLoading || !profile) return null


  return useQuery<Organization[]>({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
    retry: 1,
  })
}

export function useCreateOrganization() {
  // Implementation for creating an organization
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => {
      return createOrganization(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organisationen er blevet oprettet");
    },
    onError: (error: any) => {
      toast.error("Der skete en fejl: " + error.message);
    }
  });
}

export function useUpdateOrganization() {
  // Implementation for updating an organization
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...updates }: { id: string } & Partial<OrganizationFormValues>) => {
      return updateOrganization(id, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organisationen er blevet opdateret");
    },
    onError: (error: any) => {
      toast.error("Der skete en fejl: " + error.message);
    }
  });
}

export function useDeleteOrganization() {
  // Implementation for deleting an organization
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => {
      // Assuming there's a deleteOrganization function in the API
      return deleteOrganization(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organisationen er blevet slettet");
    },
    onError: (error: any) => {
      toast.error("Der skete en fejl: " + error.message);
    }
  });
}



