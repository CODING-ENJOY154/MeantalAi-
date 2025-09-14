"use client";

import { useState } from "react";
import { provideMultilingualSupport, MultilingualSupportOutput } from "@/ai/flows/provide-multilingual-support";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, Languages } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function TranslatorForm() {
    const [text, setText] = useState("");
    const [language, setLanguage] = useState("");
    const [translation, setTranslation] = useState<MultilingualSupportOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleTranslate = async () => {
        if (!text || !language) {
            toast({ title: "Missing Information", description: "Please enter text and select a language.", variant: "destructive" });
            return;
        }
        setLoading(true);
        setTranslation(null);
        try {
            const result = await provideMultilingualSupport({ text, language });
            setTranslation(result);
        } catch (e) {
            console.error(e);
            toast({ title: "Translation Failed", description: "Could not translate the text. Please try again.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Translate for Support</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="text-to-translate">Text to translate</Label>
                        <Textarea id="text-to-translate" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter supportive text here..." />
                    </div>
                    <div className="space-y-2">
                        <Label>Target Language</Label>
                        <Select onValueChange={setLanguage} value={language}>
                            <SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Spanish">Spanish</SelectItem>
                                <SelectItem value="French">French</SelectItem>
                                <SelectItem value="German">German</SelectItem>
                                <SelectItem value="Japanese">Japanese</SelectItem>
                                <SelectItem value="Mandarin Chinese">Mandarin Chinese</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={handleTranslate} disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Languages className="mr-2 h-4 w-4" />}
                        Translate
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Translated Support</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                    {!loading && !translation && <p className="text-muted-foreground text-center pt-10">Your translation will appear here.</p>}
                    {translation && (
                        <p className="font-body whitespace-pre-wrap">{translation.translatedText}</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
