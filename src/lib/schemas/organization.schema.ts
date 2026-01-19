import * as z from "zod";

export const organizationSchema = z.object({
  name: z.string().min(2, "Navn skal være mindst 2 tegn langt"),
});

export type OrganizationFormValues = z.infer<typeof organizationSchema>;