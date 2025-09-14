import { TranslatorForm } from "./components/translator-form";

export default function TranslatorPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Multilingual Support</h1>
        <p className="text-muted-foreground">Translate text to provide emotional support in multiple languages.</p>
      </div>
      <TranslatorForm />
    </div>
  );
}
