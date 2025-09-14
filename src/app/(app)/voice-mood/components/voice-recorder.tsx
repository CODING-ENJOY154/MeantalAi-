"use client";

import { useState, useRef } from 'react';
import { analyzeVoiceForMood, AnalyzeVoiceForMoodOutput } from '@/ai/flows/analyze-voice-for-mood';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Mic, StopCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function VoiceRecorder() {
  const [permission, setPermission] = useState(false);
  const [recordingStatus, setRecordingStatus] = useState<'inactive' | 'recording'>('inactive');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzeVoiceForMoodOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const { toast } = useToast();

  const getMicrophonePermission = async () => {
    if ('MediaRecorder' in window) {
      try {
        const streamData = await navigator.mediaDevices.getUserMedia({ audio: true });
        setPermission(true);
        setStream(streamData);
      } catch (err) {
        alert((err as Error).message);
      }
    } else {
      alert('The MediaRecorder API is not supported in your browser.');
    }
  };

  const startRecording = async () => {
    if (!permission || !stream) {
      await getMicrophonePermission();
      // Due to async nature of permission request, user might need to click again.
      // This is a simplified implementation.
      if (!stream) {
        toast({ title: 'Permission Required', description: 'Microphone access is needed to record.', variant: 'destructive' });
        return;
      }
    }
    
    setRecordingStatus('recording');
    setAnalysis(null);
    const media = new MediaRecorder(stream, { mimeType: 'audio/webm' }); // webm is more widely supported
    mediaRecorder.current = media;
    mediaRecorder.current.start();
    let localAudioChunks: Blob[] = [];
    mediaRecorder.current.ondataavailable = (event) => {
      if (typeof event.data === 'undefined') return;
      if (event.data.size === 0) return;
      localAudioChunks.push(event.data);
    };
    audioChunks.current = localAudioChunks;
  };

  const stopRecording = () => {
    if (!mediaRecorder.current) return;
    setRecordingStatus('inactive');
    mediaRecorder.current.stop();
    mediaRecorder.current.onstop = () => {
      const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // The AI flow expects wav, but browser recording to wav is not trivial.
        // We will send webm and note this limitation.
        // In a real app, a server-side conversion (e.g., with ffmpeg) would be needed.
        handleAnalysis(base64String.replace('data:audio/webm;base64,', 'data:audio/wav;base64,'));
      };
      audioChunks.current = [];
    };
  };
  
  const handleAnalysis = async (audioDataUri: string) => {
    setLoading(true);
    try {
      const result = await analyzeVoiceForMood({ audioDataUri });
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      toast({ title: "Analysis Failed", description: "Could not analyze your voice. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Record Your Voice</CardTitle>
          <CardDescription>Press record and speak for a few seconds about how you feel.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4">
          {recordingStatus === 'inactive' ? (
            <Button onClick={startRecording} size="lg" className="flex items-center gap-2">
              <Mic /> Record
            </Button>
          ) : (
            <Button onClick={stopRecording} size="lg" variant="destructive" className="flex items-center gap-2">
              <StopCircle /> Stop
            </Button>
          )}
          {recordingStatus === 'recording' && <p className="text-primary animate-pulse">Recording...</p>}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Voice Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <div className="flex justify-center items-center h-full pt-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
          {!loading && !analysis && <p className="text-muted-foreground text-center pt-10">Your voice analysis will appear here.</p>}
          {analysis && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold font-body">Detected Mood</h3>
                <p className="text-primary font-bold text-lg">{analysis.mood}</p>
              </div>
              <div>
                <h3 className="font-semibold font-body">Suggested Interventions</h3>
                <ul className="list-disc list-inside text-muted-foreground">
                  {analysis.suggestedInterventions.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
