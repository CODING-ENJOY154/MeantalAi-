import { VoiceRecorder } from "./components/voice-recorder";

export default function VoiceMoodPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Voice Emotion Recognition</h1>
        <p className="text-muted-foreground">Record your voice and our AI will analyze your tone to detect your mood and suggest interventions.</p>
      </div>
      <VoiceRecorder />
    </div>
  );
}
