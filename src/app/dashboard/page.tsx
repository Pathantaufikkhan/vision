
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, PlusCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useMemoFirebase, useCollection, useDoc } from "@/firebase";
import { collection, query, where, limit, doc } from "firebase/firestore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const userDocRef = useMemoFirebase(
        () => (user && firestore ? doc(firestore, 'users', user.uid) : null),
        [user, firestore]
    );
    const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);


    const appointmentsQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(
            collection(firestore, 'appointments'),
            where('userId', '==', user.uid),
            where('status', 'in', ['pending', 'confirmed']),
            limit(1)
        );
    }, [user, firestore]);

    const { data: upcomingAppointments, isLoading: appointmentsLoading } = useCollection(appointmentsQuery);
    const upcomingAppointment = upcomingAppointments?.[0];

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login');
        }
    }, [user, isUserLoading, router]);

    if (isUserLoading || isProfileLoading || !user) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-headline font-bold text-accent">Welcome back, {userProfile?.firstName || user?.displayName || 'User'}!</h2>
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
                {appointmentsLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : upcomingAppointment ? (
                     <div>
                        <p className="text-sm font-medium">
                           {upcomingAppointment.service} on {new Date(upcomingAppointment.preferredDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">
                           Status: {upcomingAppointment.status}
                        </p>
                        <Button asChild variant="link" className="px-0 mt-2">
                           <Link href="/dashboard/appointments">View All Appointments <ArrowRight className="h-4 w-4 ml-1" /></Link>
                        </Button>
                    </div>
                ) : (
                    <>
                        <p className="text-sm text-muted-foreground">You have no upcoming appointments.</p>
                        <Button asChild variant="link" className="px-0 mt-2">
                            <Link href="/book-appointment">Book an Appointment <PlusCircle className="h-4 w-4 ml-1"/></Link>
                        </Button>
                    </>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
