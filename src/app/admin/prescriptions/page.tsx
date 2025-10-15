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
import { Download, Eye, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { prescriptions, users } from '@/lib/data';

export default function AdminPrescriptionsPage() {
  const prescriptionsWithUsers = prescriptions.map(p => {
    const user = users.find(u => u.id === p.userId);
    return { ...p, userName: user?.name || 'Unknown User' };
  });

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
                      {new Date(prescription.dateUploaded).toLocaleDateString()}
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
        </CardContent>
      </Card>
    </div>
  );
}
