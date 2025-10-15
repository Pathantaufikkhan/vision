
'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import {
  interactiveLensGuide,
  InteractiveLensGuideInput,
  InteractiveLensGuideOutput,
} from '@/ai/flows/interactive-lens-guide';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const lensGuideSchema = z.object({
  age: z.coerce.number().min(1, 'Please enter a valid age.'),
  readingNeeds: z.string().min(3, 'Please describe your reading needs.'),
  lifestyle: z.string().min(1, 'Please select your lifestyle.'),
  screenTime: z.string().min(1, 'Please select your average screen time.'),
  eyeCondition: z.string().min(2, 'Please describe your eye condition.'),
});

export default function LensGuidePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InteractiveLensGuideOutput | null>(null);

  const form = useForm<z.infer<typeof lensGuideSchema>>({
    resolver: zodResolver(lensGuideSchema),
    defaultValues: {
      age: 0,
      readingNeeds: '',
      lifestyle: '',
      screenTime: '',
      eyeCondition: 'none',
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof lensGuideSchema>> = async (data) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await interactiveLensGuide(data);
      setResult(response);
    } catch (error) {
      console.error('Error getting lens recommendation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent">
            Interactive Lens Guide
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Let our AI assistant help you find the perfect lenses for your lifestyle and needs.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Find Your Lenses</CardTitle>
            <CardDescription>
              Answer a few questions and we'll recommend the best lens options for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 35" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="screenTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Daily Screen Time</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your screen time" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="0-2">0-2 hours</SelectItem>
                            <SelectItem value="2-4">2-4 hours</SelectItem>
                            <SelectItem value="4-8">4-8 hours</SelectItem>
                            <SelectItem value="8+">8+ hours</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                    control={form.control}
                    name="readingNeeds"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Use</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Reading books, computer work, driving" {...field} />
                        </FormControl>
                         <FormDescription>
                           What will you use your new glasses for most?
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                <FormField
                  control={form.control}
                  name="lifestyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lifestyle</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your lifestyle" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="mostly-indoors">Mostly Indoors</SelectItem>
                            <SelectItem value="mostly-outdoors">Mostly Outdoors</SelectItem>
                            <SelectItem value="active-lifestyle">Active / Sports</SelectItem>
                             <SelectItem value="mixed">A mix of indoor and outdoor</SelectItem>
                          </SelectContent>
                        </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="eyeCondition"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Existing Eye Condition</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Nearsighted, Astigmatism, or 'none'" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <div className="flex items-center gap-2">
                        <Sparkles />
                        <span>Get Recommendations</span>
                    </div>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {result && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                AI-Powered Recommendations
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-lg">Based on your input, we recommend:</h3>
              <ul className="list-disc pl-5 space-y-2">
                {result.recommendedLenses.map((recommendation, index) => (
                    <li key={index}>{recommendation}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
