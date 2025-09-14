"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generatePersonalizedAffirmations } from "@/ai/flows/generate-personalized-affirmations";
import { Loader2, Smile, Frown, Meh, Angry, Laugh } from "lucide-react";

type Mood = "Happy" | "Sad" | "Calm" | "Stressed" | "Excited";
const moods: { name: Mood; icon: React.ElementType }[] = [
  { name: "Excited", icon: Laugh },
  { name: "Happy", icon: Smile },
  { name: "Calm", icon: Meh },
  { name: "Sad", icon: Frown },
  { name: "Stressed", icon: Angry },
];

export function MoodTracker() {
  const [loading, setLoading] = useState(false);
  const [affirmation, setAffirmation] = useState("");
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const handleMoodSelect = async (mood: Mood) => {
    setLoading(true);
    setSelectedMood(mood);
    setAffirmation("");
    try {
      const result = await generatePersonalizedAffirmations({ mood: mood.toLowerCase() });
      setAffirmation(result.affirmation);
    } catch (error) {
      console.error("Error generating affirmation:", error);
      setAffirmation("You are strong and capable. You can handle anything that comes your way.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">How are you feeling today?</CardTitle>
        <CardDescription>Log your mood to get a personalized affirmation.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
        {moods.map(({ name, icon: Icon }) => (
          <Button
            key={name}
            variant={selectedMood === name ? "default" : "outline"}
            size="lg"
            className="flex flex-col h-24 w-24 gap-2 rounded-lg transition-all transform hover:scale-105"
            onClick={() => handleMoodSelect(name)}
          >
            <Icon className="w-8 h-8" />
            <span className="font-body">{name}</span>
          </Button>
        ))}
      </CardContent>
      {loading && (
        <CardFooter className="flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardFooter>
      )}
      {affirmation && !loading && (
        <CardFooter>
          <Card className="w-full bg-accent/20 border-accent/50 shadow-inner">
            <CardHeader className="pb-2">
              <CardTitle className="font-headline text-lg text-accent-foreground/90">Your Affirmation</CardTitle>
            </CardHeader>
            <CardContent>
              <blockquote className="text-xl text-center font-body text-accent-foreground/80 italic">
                &ldquo;{affirmation}&rdquo;
              </blockquote>
            </CardContent>
          </Card>
        </CardFooter>
      )}
    </Card>
  );
}
