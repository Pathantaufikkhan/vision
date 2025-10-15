
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { featuredProducts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductsPage() {
  return (
    <div className="container mx-auto py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent">
          Our Collection
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our wide range of frames, sunglasses, and lenses. Quality and style, guaranteed.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {featuredProducts.concat(featuredProducts).map((product, index) => {
          const productImage = PlaceHolderImages.find(p => p.id === product.imageId);
          return (
            <Card key={`${product.id}-${index}`} className="overflow-hidden group">
              <CardHeader className="p-0 relative">
                 {productImage && (
                    <Image
                      src={productImage.imageUrl}
                      alt={product.name}
                      data-ai-hint={productImage.imageHint}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full aspect-[3/2] transition-transform duration-300 group-hover:scale-105"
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
          );
        })}
      </div>
    </div>
  );
}
