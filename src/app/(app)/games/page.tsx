"use client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const BreathingCycle = () => {
    const [text, setText] = useState("Get Ready...");
    const [animationState, setAnimationState] = useState("paused");

    useEffect(() => {
        if (animationState !== 'running') return;

        const sequence = [
            { text: "Inhale...", duration: 4000 },
            { text: "Hold...", duration: 4000 },
            { text: "Exhale...", duration: 6000 },
            { text: "Pause...", duration: 2000 },
        ];

        let currentIndex = 0;
        let timeoutId: NodeJS.Timeout;

        const nextStep = () => {
            const currentStep = sequence[currentIndex];
            setText(currentStep.text);
            currentIndex = (currentIndex + 1) % sequence.length;
            timeoutId = setTimeout(nextStep, currentStep.duration);
        };

        nextStep();

        return () => clearTimeout(timeoutId);
    }, [animationState]);


    const toggleAnimation = () => {
        setAnimationState(prev => prev === 'running' ? 'paused' : 'running');
        if (animationState === 'paused') {
             setText("Inhale...")
        } else {
             setText("Paused")
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="font-headline text-center">Guided Breathing</CardTitle>
                 <CardDescription className="text-center">Follow the guide to relax your mind.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-8 p-8">
                <div className="relative flex items-center justify-center w-48 h-48">
                    <div
                        className={`absolute w-full h-full bg-primary/20 rounded-full ${animationState === 'running' ? 'animate-[pulse_12s_ease-in-out_infinite]' : ''}`}
                    ></div>
                    <div className="relative z-10 text-2xl font-bold font-headline text-foreground">
                        {text}
                    </div>
                </div>
                <Button onClick={toggleAnimation}>
                    {animationState === 'running' ? "Pause" : "Start"}
                </Button>
            </CardContent>
             <style jsx>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(0.8); opacity: 0.7; }
                    33% { transform: scale(1.2); opacity: 1; } /* Inhale */
                    66% { transform: scale(1.2); opacity: 1; } /* Hold */
                    90% { transform: scale(0.8); opacity: 0.7; } /* Exhale */
                }
            `}</style>
        </Card>
    );
};


export default function GamesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Stress Relief Games</h1>
        <p className="text-muted-foreground">Small interactive games to reduce stress and improve focus.</p>
      </div>
      <BreathingCycle />
    </div>
  );
}
