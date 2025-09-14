'use server';
/**
 * @fileOverview Converts user emotions into personalized stories, poems, or visual narratives.
 *
 * - convertEmotionsToNarratives - A function that handles the emotion conversion process.
 * - ConvertEmotionsToNarrativesInput - The input type for the convertEmotionsToNarratives function.
 * - ConvertEmotionsToNarrativesOutput - The return type for the convertEmotionsToNarratives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertEmotionsToNarrativesInputSchema = z.object({
  emotion: z
    .string()
    .describe('The emotion to convert into a narrative (e.g., happy, sad, angry).'),
  narrativeType: z
    .enum(['story', 'poem', 'visual narrative'])
    .describe('The type of narrative to generate.'),
});
export type ConvertEmotionsToNarrativesInput = z.infer<
  typeof ConvertEmotionsToNarrativesInputSchema
>;

const ConvertEmotionsToNarrativesOutputSchema = z.object({
  narrative: z.string().describe('The generated narrative based on the emotion.'),
});
export type ConvertEmotionsToNarrativesOutput = z.infer<
  typeof ConvertEmotionsToNarrativesOutputSchema
>;

export async function convertEmotionsToNarratives(
  input: ConvertEmotionsToNarrativesInput
): Promise<ConvertEmotionsToNarrativesOutput> {
  return convertEmotionsToNarrativesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertEmotionsToNarrativesPrompt',
  input: {schema: ConvertEmotionsToNarrativesInputSchema},
  output: {schema: ConvertEmotionsToNarrativesOutputSchema},
  prompt: `You are an AI that converts emotions into narratives.

  The user is feeling "{{emotion}}". Convert this emotion into a "{{narrativeType}}".

  Here is the narrative:`,
});

const convertEmotionsToNarrativesFlow = ai.defineFlow(
  {
    name: 'convertEmotionsToNarrativesFlow',
    inputSchema: ConvertEmotionsToNarrativesInputSchema,
    outputSchema: ConvertEmotionsToNarrativesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
