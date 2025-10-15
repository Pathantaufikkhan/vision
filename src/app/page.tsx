
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  User,
  Star,
  PlusCircle,
  BookOpen,
  Heart,
  Loader2,
} from 'lucide-react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { featuredProducts, testimonials, eyeCareTips } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (isUserLoading || user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
            See Better, Live Brighter
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Discover a new perspective with our premium eyewear and expert care.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/products">
                Shop The Collection <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/book-appointment">
                Book an Appointment <PlusCircle className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="products" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
              Featured Frames
            </h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-xl mx-auto">
              Handpicked styles for every look. Find your perfect match today.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredProducts.map((product) => {
                const productImage = PlaceHolderImages.find(p => p.id === product.imageId);
                return (
                  <CarouselItem
                    key={product.id}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="p-1">
                      <Card className="overflow-hidden group">
                        <CardHeader className="p-0 relative">
                           {productImage && (
                              <Image
                                src={productImage.imageUrl}
                                alt={product.name}
                                data-ai-hint={productImage.imageHint}
                                width={600}
                                height={400}
                                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                              />
                           )}
                           <Badge variant="secondary" className="absolute top-4 left-4">{product.category}</Badge>
                        </CardHeader>
                        <CardContent className="p-4">
                          <CardTitle className="font-headline text-xl">{product.name}</CardTitle>
                          <p className="text-muted-foreground mt-1">{product.material}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center p-4 pt-0">
                          <p className="text-xl font-semibold text-primary">{product.price}</p>
                           <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                              <Heart className="h-5 w-5" />
                              <span className="sr-only">Add to Favorites</span>
                            </Button>
                            <Button>Add to Cart</Button>
                          </div>
                        </CardFooter>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Stories of clearer vision and happy faces.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => {
              const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.imageId);
              return (
              <Card key={testimonial.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center">
                    <Avatar>
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} data-ai-hint={avatarImage.imageHint} alt={testimonial.name} />}
                      <AvatarFallback>
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                      <p className="font-semibold">{testimonial.name}</p>
                      <div className="flex text-primary">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic">"{testimonial.quote}"</p>
                </CardContent>
                <CardFooter>
                   <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </section>

      <section id="eye-care" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
              Your Guide to Eye Health
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Essential tips for maintaining healthy vision in a digital world.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eyeCareTips.map((tip) => {
               const tipImage = PlaceHolderImages.find(p => p.id === tip.imageId);
              return (
              <Card key={tip.id} className="overflow-hidden group">
                 {tipImage && (
                    <Image
                      src={tipImage.imageUrl}
                      alt={tip.title}
                      data-ai-hint={tipImage.imageHint}
                      width={400}
                      height={250}
                      className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{tip.summary}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" asChild className="p-0">
                    <Link href="#">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}
