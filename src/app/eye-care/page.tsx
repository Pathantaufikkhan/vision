
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { eyeCareTips } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EyeCarePage() {
  return (
    <div className="container mx-auto py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent">
          Your Guide to Eye Health
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Essential tips and expert advice for maintaining healthy vision in a digital world.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {eyeCareTips.map((tip) => {
           const tipImage = PlaceHolderImages.find(p => p.id === tip.imageId);
          return (
          <Card key={tip.id} className="overflow-hidden group flex flex-col">
             {tipImage && (
                <div className="relative w-full h-48">
                    <Image
                    src={tipImage.imageUrl}
                    alt={tip.title}
                    data-ai-hint={tipImage.imageHint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
              )}
            <div className="flex flex-col flex-grow">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{tip.summary}</p>
                </CardContent>
                <CardFooter>
                    <Button variant="link" asChild className="p-0">
                        <Link href="#">
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </div>
          </Card>
        )})}
      </div>
    </div>
  );
}
