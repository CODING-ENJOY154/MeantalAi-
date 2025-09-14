'use server';

/**
 * @fileOverview Provides emotional support in multiple languages using AI translation.
 *
 * - provideMultilingualSupport - A function that translates text to a specified language.
 * - MultilingualSupportInput - The input type for the provideMultilingualSupport function.
 * - MultilingualSupportOutput - The return type for the provideMultilingualSupport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MultilingualSupportInputSchema = z.object({
  text: z.string().describe('The text to be translated and used for emotional support.'),
  language: z.string().describe('The target language for the emotional support.'),
});
export type MultilingualSupportInput = z.infer<typeof MultilingualSupportInputSchema>;

const MultilingualSupportOutputSchema = z.object({
  translatedText: z.string().describe('The translated text providing emotional support.'),
});
export type MultilingualSupportOutput = z.infer<typeof MultilingualSupportOutputSchema>;

export async function provideMultilingualSupport(
  input: MultilingualSupportInput
): Promise<MultilingualSupportOutput> {
  return provideMultilingualSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'multilingualSupportPrompt',
  input: { schema: MultilingualSupportInputSchema },
  output: { schema: MultilingualSupportOutputSchema },
  prompt: `Translate the following text to {{language}} and adapt it to provide emotional support:\n\n{{text}}`,
});

const provideMultilingualSupportFlow = ai.defineFlow(
  {
    name: 'provideMultilingualSupportFlow',
    inputSchema: MultilingualSupportInputSchema,
    outputSchema: MultilingualSupportOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
