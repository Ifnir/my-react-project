import { useOrganizations } from "../../hooks/useOrganization"
import { useProfile } from "../../hooks/useProfile"

interface Props {
  selectedOrg: string;
  onOrgChange: (id: string) => void;
}

export function OrganizationSwitcher({ selectedOrg, onOrgChange }: Props) {
  const { data: profile } = useProfile()
  const orgsQuery = useOrganizations()

  if (!profile || !orgsQuery || !orgsQuery.data) return null
  
  const orgs = orgsQuery.data

  return (
    <div className="border border-orange-500 p-4 rounded bg-white mb-6">
      <label className="block mb-2 text-green-300 font-bold">
        Switch Organization
      </label>
      <select 
        value={selectedOrg} 
        onChange={(e) => onOrgChange(e.target.value)}
        className="bg-white border border-orange-500 p-2 rounded w-full"
      >
        <option value="">All organizations</option>
        {orgs?.map(org => (
          <option key={org.id} value={org.id}>
            {org.name}
          </option>
        ))}
      </select>
    </div>
  )
}