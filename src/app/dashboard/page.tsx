import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { users } from "@/lib/data";
import { ArrowRight, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const currentUser = users[0]; // mock current user

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-headline font-bold text-accent">Welcome back, {currentUser.name}!</h2>
        <p className="text-muted-foreground">Here's a quick overview of your account.</p>
      </div>
      <Separator />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Your latest eyewear purchases.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">You have no recent orders.</p>
                <Button asChild variant="link" className="px-0 mt-2">
                    <Link href="/products">Start Shopping <ArrowRight className="h-4 w-4 ml-1"/></Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled visits.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">You have no upcoming appointments.</p>
                <Button asChild variant="link" className="px-0 mt-2">
                    <Link href="/contact">Book an Appointment <PlusCircle className="h-4 w-4 ml-1"/></Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
