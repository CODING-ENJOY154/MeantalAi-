import { StorytellerForm } from "./components/storyteller-form";

export default function StorytellerPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Mood Storyteller</h1>
        <p className="text-muted-foreground">Convert your emotions into personalized stories or poems for reflection and processing.</p>
      </div>
      <StorytellerForm />
    </div>
  );
}
