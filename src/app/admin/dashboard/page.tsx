
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, CalendarClock, Loader2, MessageSquare } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, collectionGroup } from 'firebase/firestore';
import React from "react";

export default function AdminDashboardPage() {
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
      setIsAdmin(false);
      setIsCheckingAdmin(false);
    }
  }, [user, isUserLoading]);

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

  const feedbackQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'feedback') : null),
    [firestore, isAdmin]
  );
  const { data: feedback, isLoading: feedbackLoading } = useCollection(feedbackQuery);


  const stats = [
    { 
      title: "Total Appointments", 
      icon: CalendarClock, 
      value: appointments?.length || 0, 
      loading: appointmentsLoading,
      description: "Total number of appointments requested."
    },
    { 
      title: "Total Users", 
      icon: Users, 
      value: users?.length || 0,
      loading: usersLoading,
      description: "Total registered users."
    },
    { 
      title: "Total Prescriptions", 
      icon: FileText, 
      value: prescriptions?.length || 0,
      loading: prescriptionsLoading,
      description: "Total number of uploaded prescriptions."
    },
     { 
      title: "Total Feedback", 
      icon: MessageSquare, 
      value: feedback?.length || 0,
      loading: feedbackLoading,
      description: "Total number of feedback submissions."
    },
  ];

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-headline font-bold text-accent mb-8">
        Admin Dashboard
      </h1>

      {isUserLoading || isCheckingAdmin ? (
        <div className="flex justify-center items-center h-48">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !isAdmin ? (
        <div className="text-center py-12 bg-card rounded-lg border">
          <p className="text-muted-foreground">You do not have permission to view this page.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {stat.loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{stat.value}</div>}
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
