
'use client';

import React, { useEffect, useState } from 'react';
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
import { Download, Eye, FileText, Loader2 } from 'lucide-react';
import { collection, collectionGroup, query, getDocs } from 'firebase/firestore';
import { format } from 'date-fns';
import { useFirestore, useUser } from '@/firebase';

type Prescription = {
    id: string;
    userId: string;
    userName: string;
    patientName: string;
    dateUploaded: string;
    fileName: string;
    fileUrl: string;
};

export default function AdminPrescriptionsPage() {
  const [prescriptionsWithUsers, setPrescriptionsWithUsers] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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
      setIsCheckingAdmin(false);
    }
  }, [user, isUserLoading]);

  useEffect(() => {
    const fetchPrescriptions = async () => {
      if (!firestore || !isAdmin) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const prescriptionsQuery = query(collectionGroup(firestore, 'prescriptions'));
        const prescriptionSnap = await getDocs(prescriptionsQuery);
        
        const usersSnap = await getDocs(collection(firestore, 'users'));
        const usersData = usersSnap.docs.reduce((acc, doc) => {
            const data = doc.data();
            acc[doc.id] = data;
            return acc;
        }, {} as {[key: string]: any});

        const fetchedPrescriptions = prescriptionSnap.docs.map(doc => {
            const data = doc.data();
            const user = usersData[data.userId];
            const userName = user ? `${user.firstName} ${user.lastName}` : 'Unknown User';
            return {
                id: doc.id,
                userId: data.userId,
                userName: userName,
                patientName: data.details.patientName,
                dateUploaded: format(data.uploadDate.toDate(), 'PPP'),
                fileName: data.details.fileName,
                fileUrl: data.details.fileUrl,
            };
        });
        setPrescriptionsWithUsers(fetchedPrescriptions);
      } catch (error) {
        console.error("Error fetching prescriptions:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    if(!isCheckingAdmin) {
        fetchPrescriptions();
    }
  }, [firestore, isAdmin, isCheckingAdmin]);


  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-headline font-bold text-accent">
            User Prescriptions
          </h1>
          <p className="text-muted-foreground mt-1">
            Review and manage prescriptions uploaded by users.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Submitted Prescriptions</CardTitle>
          <CardDescription>
            A list of all prescriptions currently in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isCheckingAdmin || isLoading ? (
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
                  <TableHead>User Name</TableHead>
                  <TableHead>Patient Name</TableHead>
                  <TableHead className="hidden md:table-cell">Date Uploaded</TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptionsWithUsers.length > 0 ? (
                  prescriptionsWithUsers.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-medium">{prescription.userName}</TableCell>
                      <TableCell>{prescription.patientName}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        {prescription.dateUploaded}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{prescription.fileName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" asChild>
                              <a href={prescription.fileUrl} target="_blank" rel="noopener noreferrer">
                                  <Eye className="h-4 w-4" />
                                  <span className="sr-only">View</span>
                              </a>
                          </Button>
                          <Button variant="ghost" size="icon" asChild>
                              <a href={prescription.fileUrl} download={prescription.fileName}>
                                  <Download className="h-4 w-4" />
                                  <span className="sr-only">Download</span>
                              </a>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                      No prescriptions found.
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
