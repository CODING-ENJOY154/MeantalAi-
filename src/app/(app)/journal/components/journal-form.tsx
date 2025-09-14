"use client";

import { useState } from "react";
import { analyzeDreamsForInsights, AnalyzeDreamsForInsightsOutput } from "@/ai/flows/analyze-dreams-for-insights";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

export function JournalForm() {
    const [dream, setDream] = useState("");
    const [analysis, setAnalysis] = useState<AnalyzeDreamsForInsightsOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleAnalyze = async () => {
        if (!dream) return;
        setLoading(true);
        setAnalysis(null);
        try {
            const result = await analyzeDreamsForInsights({ dreamRecord: dream });
            setAnalysis(result);
        } catch (e) {
            console.error(e);
            toast({
                title: "Analysis Failed",
                description: "There was an error analyzing your dream. Please try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">New Dream Entry</CardTitle>
                     <CardDescription>Describe your dream in as much detail as possible...</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea 
                        value={dream}
                        onChange={(e) => setDream(e.target.value)}
                        rows={10}
                        className="font-body"
                    />
                    <Button onClick={handleAnalyze} disabled={loading || !dream}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        Analyze Dream
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Dream Analysis</CardTitle>
                    <CardDescription>Insights from your subconscious mind.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                    {!loading && !analysis && <p className="text-muted-foreground text-center pt-10">Your dream analysis will appear here.</p>}
                    {analysis && (
                        <Accordion type="single" collapsible className="w-full font-body" defaultValue="item-1">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>Recurring Themes</AccordionTrigger>
                                <AccordionContent>{analysis.recurringThemes}</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger>Symbols</AccordionTrigger>
                                <AccordionContent>{analysis.symbols}</AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-3">
                                <AccordionTrigger>Emotional Patterns</AccordionTrigger>
                                <AccordionContent>{analysis.emotionalPatterns}</AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-4">
                                <AccordionTrigger>Overall Insights</AccordionTrigger>
                                <AccordionContent>{analysis.overallInsights}</AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
