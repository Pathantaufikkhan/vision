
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
import { Eye, Check, Trash2, Star, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, doc, orderBy, query } from 'firebase/firestore';
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import React from 'react';

export default function AdminFeedbackPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = React.useState(true);

  React.useEffect(() => {
    if(isUserLoading) return;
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
  
  const feedbackQuery = useMemoFirebase(
    () => (firestore && isAdmin ? query(collection(firestore, 'feedback'), orderBy('createdAt', 'desc')) : null),
    [firestore, isAdmin]
  );
  const { data: feedback, isLoading: feedbackLoading } = useCollection(feedbackQuery);

  const handleMarkAsRead = (id: string) => {
    if (!firestore) return;
    const feedbackRef = doc(firestore, 'feedback', id);
    updateDocumentNonBlocking(feedbackRef, { status: 'read' });
  };

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (confirm('Are you sure you want to delete this feedback?')) {
      const feedbackRef = doc(firestore, 'feedback', id);
      deleteDocumentNonBlocking(feedbackRef);
    }
  };
  
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(3)].map((_, i) => (
          <Star
            key={i}
            className={cn('h-4 w-4', i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300')}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-headline font-bold text-accent">
            User Feedback
          </h1>
          <p className="text-muted-foreground mt-1">
            Review and manage feedback submitted by users.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Feedback</CardTitle>
          <CardDescription>
            A list of all feedback submissions.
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
                  <TableHead>User</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="max-w-[400px]">Message</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feedbackLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                      <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                    </TableCell>
                  </TableRow>
                ) : feedback && feedback.length > 0 ? (
                  feedback.map((item) => (
                    <TableRow key={item.id} className={cn(item.status === 'new' && 'bg-blue-50')}>
                      <TableCell className="font-medium">
                          <div>{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.email}</div>
                      </TableCell>
                      <TableCell>{renderStars(item.rating)}</TableCell>
                      <TableCell className="max-w-[400px] truncate">{item.message}</TableCell>
                      <TableCell>{item.createdAt ? format(item.createdAt.toDate(), "PPP") : 'N/A'}</TableCell>
                      <TableCell>
                        <Badge variant={item.status === 'new' ? 'default' : 'secondary'} className="capitalize">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                              {item.photoUrl && (
                                  <Button variant="ghost" size="icon" asChild>
                                      <a href={item.photoUrl} target="_blank" rel="noopener noreferrer">
                                          <Eye className="h-4 w-4" />
                                          <span className="sr-only">View Photo</span>
                                      </a>
                                  </Button>
                              )}
                              {item.status === 'new' && (
                                  <Button variant="ghost" size="icon" onClick={() => handleMarkAsRead(item.id)}>
                                      <Check className="h-4 w-4" />
                                      <span className="sr-only">Mark as Read</span>
                                  </Button>
                              )}
                              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(item.id)}>
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Delete</span>
                              </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                      No feedback found.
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
