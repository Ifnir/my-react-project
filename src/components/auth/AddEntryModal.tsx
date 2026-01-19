import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { InventoryForm } from "@/pages/admin/InventoryPage";
import { useProfile } from "@/hooks/useProfile";
import { CreateUserForm } from "@/pages/admin/forms/CreateUserForm";
import { OrganizationForm } from "@/pages/admin/Organization";

// Her kan du importere dine specifikke formularer
// import { UserForm } from "./forms/UserForm";
// import { OrgForm } from "./forms/OrgForm";

export function AddEntryModal({ activeSection, selectedOrgId }: { activeSection: string | null, selectedOrgId: string | null }) {
  const [open, setOpen] = useState(false);
  const { data: profile, isLoading: profileLoading } = useProfile();

  // UNDGÅ tidlig return her, da det kan ødelægge Dialog-tilstanden
  // Vis hellere en loader inde i modalen eller deaktiver knappen

  const getTitle = () => {
    switch (activeSection) {
      case "users": return "Add New User";
      case "organizations": return "Create Organization";
      case "inventory": return "Add Inventory Item";
      default: return "Add New Entry";
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="sm" 
          disabled={profileLoading} // Deaktiver hvis profil ikke er klar
          className="gap-2 bg-white text-primary hover:bg-slate-100 border border-input"
        >
          <Plus className="w-4 h-4" />
          Add new
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new {activeSection?.slice(0, -1)}.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {activeSection === "users" && (
             <CreateUserForm
              onSuccess={() => setOpen(false)} defaultOrgId={(selectedOrgId && selectedOrgId !== "all") 
                ? selectedOrgId 
                : profile.organization_id}             />
          )}
          
          {activeSection === "organizations" && profile && (
            <OrganizationForm onSuccess={() => setOpen(false)} />
          )}

          {/* RETTELSE HER: Ingen ekstra DialogContent eller DialogHeader */}
          {activeSection === "inventory" && profile && (
            <InventoryForm 
              onSuccess={() => setOpen(false)} 
              // Hvis selectedOrgId er "all" eller tomt, fald tilbage til profilens ID
              // ellers brug den valgte organisation fra din dropdown
              defaultOrgId={(selectedOrgId && selectedOrgId !== "all") 
                ? selectedOrgId 
                : profile.organization_id} 
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}