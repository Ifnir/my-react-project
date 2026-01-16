import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Package,
  Users,
  FileText,
  LogOut,
  ChevronDown,
  Search,
  Building2,
} from "lucide-react";

// Dine egne hooks og komponenter
import { useProfile } from "@/hooks/useProfile";
import { useOrganizations } from "@/hooks/useOrganization";

// UI Komponenter
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import Organization from "./Organization";
import { BookingsPage } from "./BookingsPage";
import { UsersPage } from "./UsersPage";
import { AddEntryModal } from "@/components/auth/AddEntryModal";
import { InventoryList } from "./InventoryPage";

const navItems = [
  { id: "bookings", label: "Bookings", icon: Calendar },
  { id: "organization", label: "Organization", icon: FileText },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "users", label: "Users", icon: Users },
  { id: "posts", label: "Posts", icon: FileText },
];

export default function AdminDashboard() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const orgsQuery = useOrganizations();
  const orgs = orgsQuery?.data;
  
  const [activeSection, setActiveSection] = useState("bookings");
  const [selectedOrgId, setSelectedOrgId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");


  if (profileLoading || !profile) return null;

  // Find navnet på den valgte organisation til display
  const currentOrgName = orgs?.find(o => o.id === selectedOrgId)?.name || "All Organizations";

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      cancelled: "bg-red-50 text-red-700 border-red-200",
    };
    return styles[status] || "bg-zinc-100 text-zinc-600 border-zinc-200";
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-border bg-sidebar flex flex-col">
        <div className="p-5 border-b border-border">
          {profile.role === "super_admin" ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent transition-colors text-left">
                  <div className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                    {currentOrgName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{currentOrgName}</p>
                    <p className="text-xs text-muted-foreground">Switch organization</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 bg-white border border-border shadow-md z-[100]">
                <DropdownMenuItem onClick={() => setSelectedOrgId("")}>
                  All Organizations
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {orgs?.map((org) => (
                  <DropdownMenuItem key={org.id} onClick={() => setSelectedOrgId(org.id)}>
                    {org.name}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  <span>Create organization</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-3 p-2.5">
              <div className="w-9 h-9 rounded-lg bg-zinc-800 text-white flex items-center justify-center font-semibold text-sm">
                {profile.organization_name?.charAt(0) || "O"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {profile.organization_name || "My Org"}
                </p>
              </div>
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                activeSection === item.id
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-border">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-border flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold capitalize">{activeSection}</h1>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-64 h-9 bg-muted/50 border-0"
              />
            </div>
            <div className="flex items-center gap-2">
              {/* Vis kun knappen hvis selectedOrgId findes, og ikke er "all" eller en tom streng */}
              {selectedOrgId && selectedOrgId !== "all" && selectedOrgId !== "" && (
                <AddEntryModal 
                  activeSection={activeSection} 
                  selectedOrgId={selectedOrgId} 
                />
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          <motion.div
            key={activeSection + selectedOrgId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            

            {/* DATA TABLE */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">

              <BookingsPage 
                activeSection={activeSection} 
                selectedOrgId={selectedOrgId} 
                getStatusBadge={getStatusBadge} 
              />
              <Organization activeSection={activeSection} />
              <UsersPage activeSection={activeSection} selectedOrgId={selectedOrgId} />
              <InventoryList 
                activeSection={activeSection} 
                organizationId={selectedOrgId} // Her mapper vi selectedOrgId til organizationId
              />

              
              {activeSection == null && (
                <div className="p-10 text-center text-muted-foreground">
                  Content for {activeSection} is coming soon...
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
