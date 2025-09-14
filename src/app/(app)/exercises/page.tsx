import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Wind, Brain, HeartPulse } from "lucide-react";

const exercises = [
  {
    title: "Box Breathing",
    description: "A simple technique to calm your nervous system. Inhale for 4s, hold for 4s, exhale for 4s, hold for 4s.",
    icon: Wind,
  },
  {
    title: "5-4-3-2-1 Grounding",
    description: "Engage your senses. Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.",
    icon: Brain,
  },
  {
    title: "Mindful Body Scan",
    description: "Bring attention to each part of your body, from toes to head, noticing any sensations without judgment.",
    icon: Zap,
  },
  {
    title: "Three Good Things",
    description: "At the end of your day, write down three things that went well and their causes. It helps cultivate gratitude.",
    icon: HeartPulse,
  }
];

export default function ExercisesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Wellness Exercises</h1>
        <p className="text-muted-foreground">Simple exercises to improve your mental well-being. Accessible anytime, anywhere.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {exercises.map((exercise, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <exercise.icon className="w-8 h-8 text-primary" />
              <CardTitle className="font-headline">{exercise.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{exercise.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
