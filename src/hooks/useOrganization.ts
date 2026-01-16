import { useQuery } from "@tanstack/react-query"
import { getOrganizations, type Organization } from "@/api/organizations.api"
import { useProfile } from "./useProfile"

export function useOrganizations() {
  const { data: profile, isLoading } = useProfile()
  
  if (isLoading || !profile) return null


  return useQuery<Organization[]>({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
    retry: 1,
  })
}




