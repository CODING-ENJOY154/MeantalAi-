'use server';

/**
 * @fileOverview Generates personalized affirmations based on the user's logged mood.
 *
 * - generatePersonalizedAffirmations - A function that generates personalized affirmations.
 * - GeneratePersonalizedAffirmationsInput - The input type for the generatePersonalizedAffirmations function.
 * - GeneratePersonalizedAffirmationsOutput - The return type for the generatePersonalizedAffirmations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedAffirmationsInputSchema = z.object({
  mood: z
    .string()
    .describe("The user's current mood, e.g., 'happy', 'sad', 'anxious'."),
});
export type GeneratePersonalizedAffirmationsInput = z.infer<
  typeof GeneratePersonalizedAffirmationsInputSchema
>;

const GeneratePersonalizedAffirmationsOutputSchema = z.object({
  affirmation: z
    .string()
    .describe('A personalized affirmation based on the user mood.'),
});
export type GeneratePersonalizedAffirmationsOutput = z.infer<
  typeof GeneratePersonalizedAffirmationsOutputSchema
>;

export async function generatePersonalizedAffirmations(
  input: GeneratePersonalizedAffirmationsInput
): Promise<GeneratePersonalizedAffirmationsOutput> {
  return generatePersonalizedAffirmationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedAffirmationsPrompt',
  input: {schema: GeneratePersonalizedAffirmationsInputSchema},
  output: {schema: GeneratePersonalizedAffirmationsOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized affirmations based on the user's current mood.

  Mood: {{{mood}}}

  Generate a single, positive and uplifting affirmation that is tailored to this mood, designed to boost their self-esteem and improve their emotional state. The affirmation should be short and memorable.
  `,
});

const generatePersonalizedAffirmationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedAffirmationsFlow',
    inputSchema: GeneratePersonalizedAffirmationsInputSchema,
    outputSchema: GeneratePersonalizedAffirmationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
