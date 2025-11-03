
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarClock, Check, X, CheckCheck, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, doc, orderBy, query } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import React from 'react';

export default function AdminAppointmentsPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = React.useState(true);


  React.useEffect(() => {
    if (isUserLoading) return;
    if (user) {
      user.getIdTokenResult().then(idTokenResult => {
        setIsAdmin(!!idTokenResult.claims.admin);
        setIsCheckingAdmin(false);
      });
    } else {
      // Not logged in, so not an admin.
      setIsAdmin(false);
      setIsCheckingAdmin(false);
    }
  }, [user, isUserLoading]);

  const appointmentsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? query(collection(firestore, 'appointments'), orderBy('createdAt', 'desc')) : null),
    [firestore, isAdmin]
  );
  const { data: appointments, isLoading: appointmentsLoading } = useCollection(appointmentsQuery);

  const handleStatusChange = (id: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    if (!firestore) return;
    const appointmentRef = doc(firestore, 'appointments', id);
    updateDocumentNonBlocking(appointmentRef, { status });
  };
  
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isLoading = isUserLoading || isCheckingAdmin || (isAdmin && appointmentsLoading);

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-headline font-bold text-accent flex items-center gap-2">
            <CalendarClock /> Appointment Requests
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage all user appointment requests.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
          <CardDescription>
            A list of all appointments currently in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isUserLoading || isCheckingAdmin ? (
             <div className="flex justify-center items-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
             </div>
          ) : !isAdmin ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">You do not have permission to view this page.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointmentsLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">
                       <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                    </TableCell>
                  </TableRow>
                ) : appointments && appointments.length > 0 ? (
                  appointments.map((appt) => (
                    <TableRow key={appt.id}>
                      <TableCell className="font-medium">{appt.name}</TableCell>
                      <TableCell>{appt.email}</TableCell>
                      <TableCell>{appt.service}</TableCell>
                      <TableCell>{format(new Date(appt.preferredDate), "PPP")}</TableCell>
                      <TableCell className='capitalize'>{appt.preferredTime}</TableCell>
                      <TableCell>
                        <Badge className={cn('capitalize', getStatusClass(appt.status))}>
                          {appt.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {appt.status === 'pending' && (
                          <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="icon" onClick={() => handleStatusChange(appt.id, 'confirmed')}>
                                  <Check className="h-4 w-4" />
                                  <span className="sr-only">Confirm</span>
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => handleStatusChange(appt.id, 'cancelled')}>
                                  <X className="h-4 w-4" />
                                  <span className="sr-only">Cancel</span>
                              </Button>
                          </div>
                        )}
                        {appt.status === 'confirmed' && (
                              <Button variant="ghost" size="icon" onClick={() => handleStatusChange(appt.id, 'completed')}>
                                  <CheckCheck className="h-4 w-4" />
                                  <span className="sr-only">Mark as Completed</span>
                              </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">
                      No appointments found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
