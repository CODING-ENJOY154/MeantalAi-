"use client";

import { SVGProps } from "react";

type Mood = "Happy" | "Sad" | "Calm" | "Anxious" | "Excited" | "Stressed";

interface AvatarDisplayProps {
  mood: Mood;
}

const HappyAvatar = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><circle cx="50" cy="50" r="45" fill="hsl(var(--primary) / 0.5)" stroke="hsl(var(--primary))" strokeWidth="2"/><circle cx="35" cy="40" r="5" fill="hsl(var(--primary-foreground))"/><circle cx="65" cy="40" r="5" fill="hsl(var(--primary-foreground))"/><path d="M30 65 Q50 85 70 65" stroke="hsl(var(--primary-foreground))" strokeWidth="3" fill="none"/></svg>
);

const SadAvatar = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><circle cx="50" cy="50" r="45" fill="hsl(var(--secondary))" stroke="hsl(var(--foreground))" strokeWidth="2"/><circle cx="35" cy="40" r="5" fill="hsl(var(--foreground))"/><circle cx="65" cy="40" r="5" fill="hsl(var(--foreground))"/><path d="M30 75 Q50 55 70 75" stroke="hsl(var(--foreground))" strokeWidth="3" fill="none"/></svg>
);

const CalmAvatar = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><circle cx="50"cy="50" r="45" fill="hsl(var(--accent) / 0.5)" stroke="hsl(var(--accent))" strokeWidth="2" /><circle cx="35" cy="40" r="5" fill="hsl(var(--accent-foreground))"/><circle cx="65" cy="40" r="5" fill="hsl(var(--accent-foreground))"/><path d="M30 70 L70 70" stroke="hsl(var(--accent-foreground))" strokeWidth="3" fill="none"/></svg>
);

export function AvatarDisplay({ mood }: AvatarDisplayProps) {
  const getAvatar = () => {
    switch (mood) {
      case "Happy":
      case "Excited":
        return <HappyAvatar className="w-32 h-32" />;
      case "Sad":
        return <SadAvatar className="w-32 h-32" />;
      case "Calm":
      case "Stressed":
      case "Anxious":
        return <CalmAvatar className="w-32 h-32" />;
      default:
        return <HappyAvatar className="w-32 h-32" />;
    }
  };

  return <div className="p-4">{getAvatar()}</div>;
}
