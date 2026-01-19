import * as z from "zod";

export const userSchema = z.object({
  email: z.string().email("Ugyldig emailadresse"),
  password: z.string().min(6, "Password skal være mindst 6 tegn"),
  role: z.enum(["user", "super_admin"], "Ugyldig rolle"),
  organization_id: z.string().uuid("Ugyldigt organisations-ID").optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;