import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { createNewUser } from "@/api/users.api";
import type { UserFormValues } from "@/lib/schemas/user.schema";

export function CreateUserForm({ 
    onSuccess,
    defaultOrgId
  }: { 
    onSuccess: () => void; 
    defaultOrgId: string;
  }) {
  const form = useForm<UserFormValues>({
    defaultValues: {
      email: "",
      password: "",
      role: "user",
      organization_id: defaultOrgId
    }
  });

  const onSubmit = async (values: any) => {
    try {
      await createNewUser(values);
      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Fejl ved oprettelse.");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem><FormLabel>Email</FormLabel><Input type="email" {...field} /></FormItem>
        )} />

        <FormField control={form.control} name="password" render={({ field }) => (
          <FormItem><FormLabel>Password</FormLabel><Input type="password" {...field} /></FormItem>
        )} />

        <FormField control={form.control} name="role" render={({ field }) => (
          <FormItem>
            <FormLabel>Rolle</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
              <SelectContent>
                <SelectItem value="user">Almindelig bruger</SelectItem>
                <SelectItem value="super_admin">Super Admin</SelectItem>
              </SelectContent>
            </Select>
          </FormItem>
        )} />

        <Button type="submit">Opret Bruger</Button>
      </form>
    </Form>
  );
}