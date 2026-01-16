import * as z from "zod";

export const inventorySchema = z.object({
  name: z.string().min(2, "Navn skal være mindst 2 tegn"),
  quantity: z.coerce.number().min(0, "Antal kan ikke være negativt"),
  organization_id: z.string().uuid("Ugyldigt organisations-ID"),
  user_id: z.string().uuid("Ugyldigt bruger-ID"),
  category: z.string().optional(),
  place: z.string().optional(),
});

export type InventoryFormValues = z.infer<typeof inventorySchema>;