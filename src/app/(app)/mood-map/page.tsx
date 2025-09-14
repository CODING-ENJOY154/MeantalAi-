import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function MoodMapPage() {
  const mapImage = PlaceHolderImages.find(img => img.id === "mood-map-1");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Community Mood Map</h1>
        <p className="text-muted-foreground">Anonymized mood trends from our global community. You are not alone.</p>
      </div>
      <Card>
        <CardContent className="p-2">
          {mapImage ? (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              width={1200}
              height={800}
              data-ai-hint={mapImage.imageHint}
              className="rounded-lg object-cover aspect-[16/9]"
            />
          ) : (
            <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
              <p>Mood map loading...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
