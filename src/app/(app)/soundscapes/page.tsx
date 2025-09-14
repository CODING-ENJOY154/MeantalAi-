import { SoundscapesForm } from "./components/soundscapes-form";

export default function SoundscapesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Personalized Soundscapes</h1>
        <p className="text-muted-foreground">Generate unique soundscapes for focus or relaxation, tailored to your mood and activity.</p>
      </div>
      <SoundscapesForm />
    </div>
  );
}
