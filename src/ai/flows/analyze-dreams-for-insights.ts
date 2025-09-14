'use server';

/**
 * @fileOverview Dream analysis AI agent.
 *
 * - analyzeDreamsForInsights - A function that handles the dream analysis process.
 * - AnalyzeDreamsForInsightsInput - The input type for the analyzeDreamsForInsights function.
 * - AnalyzeDreamsForInsightsOutput - The return type for the analyzeDreamsForInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDreamsForInsightsInputSchema = z.object({
  dreamRecord: z
    .string()
    .describe('A detailed record of the user\'s dream, including events, characters, and emotions.'),
});
export type AnalyzeDreamsForInsightsInput = z.infer<
  typeof AnalyzeDreamsForInsightsInputSchema
>;

const AnalyzeDreamsForInsightsOutputSchema = z.object({
  recurringThemes: z
    .string()
    .describe('A summary of the recurring themes found in the dream record.'),
  symbols: z
    .string()
    .describe('An analysis of the prominent symbols and their possible meanings.'),
  emotionalPatterns: z
    .string()
    .describe(
      'Identification of the emotional patterns and feelings expressed in the dream.'
    ),
  overallInsights: z
    .string()
    .describe(
      'Overall insights into the user\'s subconscious based on the dream analysis.'
    ),
});
export type AnalyzeDreamsForInsightsOutput = z.infer<
  typeof AnalyzeDreamsForInsightsOutputSchema
>;

export async function analyzeDreamsForInsights(
  input: AnalyzeDreamsForInsightsInput
): Promise<AnalyzeDreamsForInsightsOutput> {
  return analyzeDreamsForInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDreamsForInsightsPrompt',
  input: {schema: AnalyzeDreamsForInsightsInputSchema},
  output: {schema: AnalyzeDreamsForInsightsOutputSchema},
  prompt: `You are a dream analyst who interprets dreams for insights into the user\'s subconscious.

  Analyze the provided dream record for recurring themes, symbols, and emotional patterns.

  Dream Record: {{{dreamRecord}}}
  \n
  Provide a summary of the recurring themes, an analysis of the symbols, identification of emotional patterns,
  and overall insights into the user\'s subconscious based on the dream analysis.
  Be concise in your analysis and insights.`,
});

const analyzeDreamsForInsightsFlow = ai.defineFlow(
  {
    name: 'analyzeDreamsForInsightsFlow',
    inputSchema: AnalyzeDreamsForInsightsInputSchema,
    outputSchema: AnalyzeDreamsForInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
