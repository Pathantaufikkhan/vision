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
import { Download, Eye, FileText } from 'lucide-react';
import { prescriptions, users } from '@/lib/data';
import PrescriptionForm from './components/prescription-form';

export default function UserPrescriptionsPage() {
  const currentUser = users[0];
  const userPrescriptions = prescriptions.filter(p => p.userId === currentUser.id);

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
              {userPrescriptions.length > 0 ? (
                userPrescriptions.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.patientName}</TableCell>
                    <TableCell>{new Date(p.dateUploaded).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>{p.fileName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" asChild>
                            <a href={p.fileUrl} download={p.fileName}>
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
