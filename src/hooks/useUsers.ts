import { useQuery } from "@tanstack/react-query";
import { useProfile } from "./useProfile";
import { getUsers } from "@/api/users.api";
import type { User } from "@/types/user.types";


export function useUsers(organization_id?: string | null) {    
  const { data: profile, isLoading: isLoading } = useProfile();

  if (isLoading || !profile) return null

  return useQuery<User[]>({
    // Tilføj profile.organization_id til keyen så den opdaterer når profilen lander
    queryKey: ["users", organization_id, profile?.organization_id],
    
    // Brug enabled i stedet for et tidligt return
    enabled: !!profile, 
    
    queryFn: () => {
      // Logik: Hvis organization_id er specifikt sat (fra dropdown), brug det.
      // Ellers fald tilbage til profilens egen org.
      // Hvis "All" er valgt, og organization_id er null, vil getUsers hente alt.
      return getUsers(organization_id !== undefined ? organization_id : profile!.organization_id);
    },
  });
}