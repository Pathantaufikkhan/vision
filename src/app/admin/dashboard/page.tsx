
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, CalendarClock, Loader2 } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, collectionGroup } from 'firebase/firestore';
import React from "react";

export default function AdminDashboardPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      user.getIdTokenResult().then(idTokenResult => {
        setIsAdmin(!!idTokenResult.claims.admin);
      });
    }
  }, [user]);

  const prescriptionsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? query(collectionGroup(firestore, 'prescriptions')) : null),
    [firestore, isAdmin]
  );
  const { data: prescriptions, isLoading: prescriptionsLoading } = useCollection(prescriptionsQuery);

  const usersQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'users') : null),
    [firestore, isAdmin]
  );
  const { data: users, isLoading: usersLoading } = useCollection(usersQuery);

  const appointmentsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'appointments') : null),
    [firestore, isAdmin]
  );
  const { data: appointments, isLoading: appointmentsLoading } = useCollection(appointmentsQuery);

  const isLoading = isUserLoading || (isAdmin && (prescriptionsLoading || usersLoading || appointmentsLoading));

  const totalPrescriptions = prescriptions?.length || 0;
  const totalUsers = users?.length || 0;
  const totalAppointments = appointments?.length || 0;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-headline font-bold text-accent mb-8">
        Admin Dashboard
      </h1>

      {!isAdmin && !isUserLoading && (
        <div className="text-center py-12 bg-card rounded-lg border">
          <p className="text-muted-foreground">You do not have permission to view this page.</p>
        </div>
      )}

      {(isUserLoading || isAdmin) && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Appointments
              </CardTitle>
              <CalendarClock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{totalAppointments}</div>}
              <p className="text-xs text-muted-foreground">
                Total number of appointments requested.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
               {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{totalUsers}</div>}
              <p className="text-xs text-muted-foreground">
                Total registered users.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Prescriptions
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{totalPrescriptions}</div>}
              <p className="text-xs text-muted-foreground">
                Total number of uploaded prescriptions.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
