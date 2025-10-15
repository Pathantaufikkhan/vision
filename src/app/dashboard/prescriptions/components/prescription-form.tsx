"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from "lucide-react";

const prescriptionFormSchema = z.object({
  patientName: z.string().min(2, {
    message: "Patient name must be at least 2 characters.",
  }),
  prescriptionFile: z
    .any()
    .refine((files) => files?.length == 1, "Prescription file is required.")
    .refine((files) => files?.[0]?.size <= 5000000, `Max file size is 5MB.`)
    .refine(
      (files) => ["image/jpeg", "image/png", "application/pdf"].includes(files?.[0]?.type),
      "Only .jpg, .png, and .pdf formats are supported."
    ),
});

export default function PrescriptionForm() {
    const { toast } = useToast();
  const form = useForm<z.infer<typeof prescriptionFormSchema>>({
    resolver: zodResolver(prescriptionFormSchema),
    defaultValues: {
      patientName: "",
    },
  });

  function onSubmit(values: z.infer<typeof prescriptionFormSchema>) {
    console.log(values); // In a real app, you would handle file upload here.
    toast({
        title: "Prescription Uploaded!",
        description: "Your prescription has been successfully uploaded and saved to your profile.",
    })
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload a New Prescription</CardTitle>
        <CardDescription>Please provide the patient's name and the prescription file (PDF, JPG, PNG).</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="patientName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Patient Full Name</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="prescriptionFile"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Prescription File</FormLabel>
                        <FormControl>
                            <Input type="file" {...form.register("prescriptionFile")} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <Button type="submit">
                <UploadCloud className="mr-2 h-4 w-4" />
                Upload Prescription
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
