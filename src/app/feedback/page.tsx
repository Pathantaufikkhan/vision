
'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Smile, Meh, Frown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useStorage } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const feedbackSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email.'),
  message: z.string().min(10, 'Please provide at least 10 characters of feedback.'),
  photo: z.any().optional(),
  rating: z.number().min(1).max(3, 'Please select a rating.'),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export default function FeedbackPage() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      rating: 0,
    },
  });

  useEffect(() => {
    if (user) {
      form.setValue('name', user.displayName || '');
      form.setValue('email', user.email || '');
    }
  }, [user, form]);

  const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  const onSubmit: SubmitHandler<FeedbackFormValues> = async (data) => {
    if (!firestore || !storage) return;
    setLoading(true);

    try {
      let photoUrl: string | undefined = undefined;
      if (data.photo && data.photo[0] instanceof File) {
        const file = data.photo[0] as File;
        const storageRef = ref(storage, `feedback/${Date.now()}_${file.name}`);
        const uploadResult = await uploadBytes(storageRef, file);
        photoUrl = await getDownloadURL(uploadResult.ref);
      }

      const feedbackData = {
        name: data.name,
        email: data.email,
        message: data.message,
        rating: data.rating,
        photoUrl: photoUrl,
        createdAt: serverTimestamp(),
        status: 'new',
        userId: user?.uid || null,
      };

      addDocumentNonBlocking(collection(firestore, 'feedback'), feedbackData);

      toast({
        title: 'Feedback Submitted!',
        description: 'Thank you for sharing your thoughts with us.',
      });

      form.reset({
        name: user?.displayName || '',
        email: user?.email || '',
        message: '',
        rating: 0,
        photo: undefined
      });
      if(fileInputRef.current) fileInputRef.current.value = "";

    } catch (error) {
      console.error('Error submitting feedback:', error);
       toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'There was an error submitting your feedback. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const satisfactionIcons = [
    { rating: 1, icon: Frown, label: 'Not Satisfied' },
    { rating: 2, icon: Meh, label: 'It\'s Okay' },
    { rating: 3, icon: Smile, label: 'Satisfied' },
  ];

  return (
    <div className="container mx-auto py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent">
            Share Your Feedback
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Your insights help us improve. Let us know about your experience.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Feedback Form</CardTitle>
            <CardDescription>
              We value your opinion. Please take a moment to fill out the form below.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How was your experience?</FormLabel>
                      <FormControl>
                        <div className="flex justify-around items-center p-2 border rounded-lg">
                          {satisfactionIcons.map(({ rating, icon: Icon, label }) => (
                            <button
                              key={rating}
                              type="button"
                              onClick={() => field.onChange(rating)}
                              className={cn(
                                'flex flex-col items-center gap-2 p-2 rounded-md transition-colors w-24',
                                field.value === rating
                                  ? 'bg-primary/10 text-primary'
                                  : 'hover:bg-accent/50'
                              )}
                            >
                              <Icon className="h-8 w-8" />
                              <span className="text-xs font-medium">{label}</span>
                            </button>
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                            <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Email</FormLabel>
                        <FormControl>
                            <Input placeholder="john.doe@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Feedback</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us more about your experience, what you liked, or what we can do better..."
                          rows={6}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Attach a photo (optional)</FormLabel>
                       <FormControl>
                          <Input type="file" accept="image/*" {...form.register("photo")} ref={fileInputRef} />
                       </FormControl>
                      <FormDescription>
                        A picture can be worth a thousand words. (Max 5MB)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    'Submit Feedback'
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}

    