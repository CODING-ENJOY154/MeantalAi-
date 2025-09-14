import { JournalForm } from "./components/journal-form";

export default function JournalPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Dream Journal</h1>
        <p className="text-muted-foreground">Record your dreams and let our AI provide insights into your subconscious.</p>
      </div>
      <JournalForm />
    </div>
  );
}
