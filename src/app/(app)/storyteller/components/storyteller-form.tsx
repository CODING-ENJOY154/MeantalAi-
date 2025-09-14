"use client";

import { useState } from "react";
import { convertEmotionsToNarratives, ConvertEmotionsToNarrativesOutput } from "@/ai/flows/convert-emotions-to-narratives";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function StorytellerForm() {
    const [emotion, setEmotion] = useState("");
    const [narrativeType, setNarrativeType] = useState<"story" | "poem" | "visual narrative">("story");
    const [narrative, setNarrative] = useState<ConvertEmotionsToNarrativesOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleGenerate = async () => {
        if (!emotion || !narrativeType) {
            toast({ title: "Missing Information", description: "Please select an emotion and narrative type.", variant: "destructive" });
            return;
        }
        setLoading(true);
        setNarrative(null);
        try {
            const result = await convertEmotionsToNarratives({ emotion, narrativeType });
            setNarrative(result);
        } catch (e) {
            console.error(e);
            toast({ title: "Generation Failed", description: "Could not generate a narrative. Please try again.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Create a Narrative</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label>Select an emotion</Label>
                        <Select onValueChange={setEmotion} value={emotion}>
                            <SelectTrigger><SelectValue placeholder="How are you feeling?" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="joy">Joy</SelectItem>
                                <SelectItem value="sadness">Sadness</SelectItem>
                                <SelectItem value="anger">Anger</SelectItem>
                                <SelectItem value="hope">Hope</SelectItem>
                                <SelectItem value="loneliness">Loneliness</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Choose a narrative type</Label>
                        <RadioGroup defaultValue="story" onValueChange={(v) => setNarrativeType(v as any)} className="flex gap-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="story" id="story" />
                                <Label htmlFor="story">Story</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="poem" id="poem" />
                                <Label htmlFor="poem">Poem</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <Button onClick={handleGenerate} disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Generate
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Narrative</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none font-body">
                    {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                    {!loading && !narrative && <p className="text-muted-foreground text-center pt-10">Your generated narrative will appear here.</p>}
                    {narrative && (
                        <p className="whitespace-pre-wrap">{narrative.narrative}</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
