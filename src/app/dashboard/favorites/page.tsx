import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-headline font-bold text-accent flex items-center gap-2">
          <Heart className="w-6 h-6" /> My Favorites
        </h2>
        <p className="text-muted-foreground">
          Your handpicked selection of favorite frames and sunglasses.
        </p>
      </div>
      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>Favorite Items</CardTitle>
          <CardDescription>
            You have not favorited any items yet.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <p>Your favorite items will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
