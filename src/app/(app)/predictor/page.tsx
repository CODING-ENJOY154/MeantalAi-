import { PredictorForm } from "./components/predictor-form";

export default function PredictorPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Stress Predictor</h1>
        <p className="text-muted-foreground">Our AI can predict upcoming stress trends and suggest proactive coping strategies.</p>
      </div>
      <PredictorForm />
    </div>
  );
}
