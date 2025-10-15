
'use client';

import { useState, useRef } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles, Upload, Smile, Meh, Frown, PartyPopper, MessageSquareWarning } from 'lucide-react';
import {
  analyzeFeedbackSentiment,
  AnalyzeFeedbackSentimentOutput,
} from '@/ai/flows/analyze-feedback-sentiment';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const feedbackSchema = z.object({
  text: z.string().min(10, 'Please provide at least 10 characters of feedback.'),
  photo: z.any().optional(),
  satisfactionRating: z.number().min(1).max(3),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export default function FeedbackPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeFeedbackSentimentOutput | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      text: '',
      satisfactionRating: 2, // Default to neutral
    },
  });

   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      form.setValue('photo', file);
    }
  };

  const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  const onSubmit: SubmitHandler<FeedbackFormValues> = async (data) => {
    setLoading(true);
    setResult(null);

    let photoDataUri: string | undefined = undefined;
    if (data.photo && data.photo instanceof File) {
        try {
            photoDataUri = await toBase64(data.photo);
        } catch (error) {
            console.error("Error converting file to base64:", error);
            toast({
                variant: 'destructive',
                title: 'File Upload Error',
                description: 'Could not process the uploaded file. Please try again.',
            });
            setLoading(false);
            return;
        }
    }


    try {
      const response = await analyzeFeedbackSentiment({
        text: data.text,
        satisfactionRating: data.satisfactionRating,
        photoDataUri,
      });
      setResult(response);
       toast({
        title: 'Feedback Submitted!',
        description: 'Thank you for sharing your thoughts with us.',
      });
      form.reset();
      if(fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error('Error analyzing feedback:', error);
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
                  name="satisfactionRating"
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

                <FormField
                  control={form.control}
                  name="text"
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
                        <Input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef}/>
                      </FormControl>
                      <FormDescription>
                        A picture can be worth a thousand words.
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
        
        {result && (
           <Alert className="mt-8 bg-blue-50 border-blue-200">
             <Sparkles className="h-4 w-4 text-blue-600" />
             <AlertTitle className="font-bold text-blue-800">AI Analysis Complete</AlertTitle>
             <AlertDescription className="text-blue-700">
               <p>Sentiment: <span className="font-semibold">{result.sentiment}</span></p>
               <p>Category: <span className="font-semibold">{result.category}</span></p>
               {result.responseNeeded && (
                 <div className="mt-2 pt-2 border-t border-blue-200">
                    <p className="font-semibold">Action Required:</p>
                    <p className="text-sm">{result.summary}</p>
                 </div>
               )}
             </AlertDescription>
           </Alert>
        )}
      </div>
    </div>
  );
}
