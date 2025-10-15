'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Download, FileText, Loader2 } from 'lucide-react';
import PrescriptionForm from './components/prescription-form';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';

export default function UserPrescriptionsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  
  const prescriptionsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    // Assuming prescriptions are stored in a subcollection of the user's document
    return query(collection(firestore, `users/${user.uid}/prescriptions`), orderBy('uploadDate', 'desc'));
  }, [user, firestore]);

  const { data: userPrescriptions, isLoading: prescriptionsLoading } = useCollection(prescriptionsQuery);
  
  const isLoading = isUserLoading || prescriptionsLoading;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-headline font-bold text-accent">My Prescriptions</h2>
        <p className="text-muted-foreground">
          Upload and manage your eye prescriptions securely.
        </p>
      </div>
      <Separator />

      <PrescriptionForm />

      <Separator />

      <div>
        <h3 className="text-lg font-medium">Uploaded Prescriptions</h3>
         <div className="mt-4 rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient Name</TableHead>
                <TableHead>Date Uploaded</TableHead>
                <TableHead>File</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                 <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                  </TableCell>
                </TableRow>
              ) : userPrescriptions && userPrescriptions.length > 0 ? (
                userPrescriptions.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.details.patientName}</TableCell>
                    <TableCell>{format(p.uploadDate.toDate(), 'PPP')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>{p.details.fileName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" asChild>
                            <a href={p.details.fileUrl} download={p.details.fileName} target="_blank" rel="noopener noreferrer">
                                <Download className="h-4 w-4" />
                                <span className="sr-only">Download</span>
                            </a>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    You haven't uploaded any prescriptions yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
         </div>
      </div>
    </div>
  );
}
