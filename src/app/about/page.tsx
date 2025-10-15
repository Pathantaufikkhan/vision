
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
  {
    name: "Dr. Evelyn Reed",
    role: "Lead Optometrist",
    imageId: "team-1",
  },
  {
    name: "Mark Chen",
    role: "Master Frame Specialist",
    imageId: "team-2",
  },
  {
    name: "Dr. Alisha Khan",
    role: "Pediatric Vision Expert",
    imageId: "team-3",
  },
];

const missionPoints = [
  "To provide unparalleled eye care with a personal touch.",
  "To offer a curated selection of high-quality, stylish eyewear.",
  "To empower our community through education on eye health.",
  "To innovate and adapt to the latest in vision technology."
]

export default function AboutPage() {
  const storeImage = PlaceHolderImages.find(img => img.id === 'about-us-store');

  return (
    <div className="bg-background">
      <section className="container mx-auto py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-accent">
              About Kwality Optical
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Since 1985, Kwality Optical has been a pillar of the community, dedicated to providing exceptional eye care and a curated selection of premium eyewear. We believe that clear vision is key to a brighter life, and our mission is to be your trusted partner in achieving it.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our state-of-the-art facility is equipped with the latest diagnostic technology, and our friendly, knowledgeable staff are here to guide you every step of the way—from comprehensive eye exams to finding the perfect frames that express your unique style.
            </p>
          </div>
           {storeImage && (
              <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={storeImage.imageUrl}
                    alt={storeImage.description}
                    data-ai-hint={storeImage.imageHint}
                    fill
                    className="object-cover"
                />
             </div>
            )}
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
              Our Mission
            </h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
              We are committed to helping you see better and live brighter.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {missionPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <p className="text-muted-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="container mx-auto py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
            Meet Our Experts
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            The dedicated professionals behind your perfect vision.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => {
            const memberImage = PlaceHolderImages.find(p => p.id === member.imageId);
            return (
              <Card key={member.name} className="text-center">
                <CardHeader>
                  <Avatar className="mx-auto h-24 w-24">
                    {memberImage && <AvatarImage src={memberImage.imageUrl} data-ai-hint={memberImage.imageHint} alt={member.name} />}
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-headline">{member.name}</CardTitle>
                  <p className="text-primary">{member.role}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  );
}
