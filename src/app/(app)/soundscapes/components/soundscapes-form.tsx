"use client";

import { useState } from "react";
import { generatePersonalizedSoundscapes, GeneratePersonalizedSoundscapesOutput } from "@/ai/flows/generate-personalized-soundscapes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, Music } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function SoundscapesForm() {
    const [mood, setMood] = useState("");
    const [activity, setActivity] = useState("");
    const [soundscape, setSoundscape] = useState<GeneratePersonalizedSoundscapesOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleGenerate = async () => {
        if (!mood || !activity) {
            toast({ title: "Missing Information", description: "Please select a mood and activity.", variant: "destructive" });
            return;
        }
        setLoading(true);
        setSoundscape(null);
        try {
            const result = await generatePersonalizedSoundscapes({ mood, activity });
            setSoundscape(result);
        } catch (e) {
            console.error(e);
            toast({ title: "Generation Failed", description: "Could not generate a soundscape. Please try again.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline">Create Your Soundscape</CardTitle>
                <CardDescription>Select your current mood and activity to begin.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Mood</Label>
                        <Select onValueChange={setMood} value={mood}>
                            <SelectTrigger><SelectValue placeholder="Select a mood" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="stressed">Stressed</SelectItem>
                                <SelectItem value="happy">Happy</SelectItem>
                                <SelectItem value="focused">Focused</SelectItem>
                                <SelectItem value="tired">Tired</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Activity</Label>
                        <Select onValueChange={setActivity} value={activity}>
                            <SelectTrigger><SelectValue placeholder="Select an activity" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="working">Working</SelectItem>
                                <SelectItem value="meditating">Meditating</SelectItem>
                                <SelectItem value="sleeping">Sleeping</SelectItem>
                                <SelectItem value="reading">Reading</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <Button onClick={handleGenerate} disabled={loading} className="w-full">
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Music className="mr-2 h-4 w-4" />}
                    Generate Soundscape
                </Button>

                {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                
                {soundscape && !loading && (
                    <div className="space-y-4 pt-4">
                        <h3 className="font-semibold font-body">Your Custom Soundscape</h3>
                        <p className="text-muted-foreground">{soundscape.soundscapeDescription}</p>
                        <audio controls src={soundscape.soundscapeUrl} className="w-full">
                            Your browser does not support the audio element.
                        </audio>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
