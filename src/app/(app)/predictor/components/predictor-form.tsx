"use client";

import { useState } from "react";
import { predictStressAndSuggestCoping, PredictStressAndSuggestCopingOutput } from "@/ai/flows/predict-stress-and-suggest-coping";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, BrainCircuit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function PredictorForm() {
    const [moodHistory, setMoodHistory] = useState("");
    const [lifestyleFactors, setLifestyleFactors] = useState("");
    const [recentEvents, setRecentEvents] = useState("");
    const [prediction, setPrediction] = useState<PredictStressAndSuggestCopingOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handlePredict = async () => {
        if (!moodHistory || !lifestyleFactors || !recentEvents) {
            toast({ title: "Missing Information", description: "Please fill out all fields to get a prediction.", variant: "destructive" });
            return;
        }
        setLoading(true);
        setPrediction(null);
        try {
            const result = await predictStressAndSuggestCoping({ moodHistory, lifestyleFactors, recentEvents });
            setPrediction(result);
        } catch (e) {
            console.error(e);
            toast({ title: "Prediction Failed", description: "There was an error generating your prediction. Please try again.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Information</CardTitle>
                    <CardDescription>Provide some context for a more accurate prediction.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="mood-history">Mood History (e.g., "Felt anxious this week, sad yesterday")</Label>
                        <Textarea id="mood-history" value={moodHistory} onChange={(e) => setMoodHistory(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lifestyle">Lifestyle Factors (e.g., "Poor sleep, busy at work")</Label>
                        <Textarea id="lifestyle" value={lifestyleFactors} onChange={(e) => setLifestyleFactors(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="events">Recent Events (e.g., "Upcoming presentation, argument with a friend")</Label>
                        <Textarea id="events" value={recentEvents} onChange={(e) => setRecentEvents(e.target.value)} />
                    </div>
                    <Button onClick={handlePredict} disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                        Predict Stress Level
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">AI Prediction &amp; Suggestions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                    {!loading && !prediction && <p className="text-muted-foreground text-center pt-10">Your prediction will appear here.</p>}
                    {prediction && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold font-body">Predicted Stress Level</h3>
                                <p className="text-primary font-bold text-lg">{prediction.predictedStressLevel}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold font-body">Potential Stressors</h3>
                                <p className="text-muted-foreground">{prediction.stressors}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold font-body">Suggested Coping Strategies</h3>
                                <p className="text-muted-foreground whitespace-pre-wrap">{prediction.copingStrategies}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
