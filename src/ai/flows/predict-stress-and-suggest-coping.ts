'use server';

/**
 * @fileOverview Predicts upcoming stress or anxiety trends using AI and suggests proactive coping strategies.
 *
 * - predictStressAndSuggestCoping - A function that predicts stress and suggests coping strategies.
 * - PredictStressAndSuggestCopingInput - The input type for the predictStressAndSuggestCoping function.
 * - PredictStressAndSuggestCopingOutput - The return type for the predictStressAndSuggestCoping function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictStressAndSuggestCopingInputSchema = z.object({
  moodHistory: z
    .string()
    .describe(
      'A detailed history of the user’s mood, including dates, times, and descriptions of emotional states.'
    ),
  lifestyleFactors: z
    .string()
    .describe(
      'Information about the user’s lifestyle, such as work schedule, sleep patterns, diet, and exercise habits.'
    ),
  recentEvents: z
    .string()
    .describe(
      'A description of recent events in the user’s life that may be contributing to stress or anxiety.'
    ),
});
export type PredictStressAndSuggestCopingInput = z.infer<
  typeof PredictStressAndSuggestCopingInputSchema
>;

const PredictStressAndSuggestCopingOutputSchema = z.object({
  predictedStressLevel: z
    .string()
    .describe(
      'The predicted level of stress or anxiety the user is likely to experience in the near future (e.g., low, medium, high).'
    ),
  stressors: z
    .string()
    .describe(
      'A list of potential stressors or triggers that may contribute to the predicted stress level.'
    ),
  copingStrategies: z
    .string()
    .describe(
      'A list of proactive coping strategies tailored to the user’s specific situation and predicted stressors.'
    ),
});
export type PredictStressAndSuggestCopingOutput = z.infer<
  typeof PredictStressAndSuggestCopingOutputSchema
>;

export async function predictStressAndSuggestCoping(
  input: PredictStressAndSuggestCopingInput
): Promise<PredictStressAndSuggestCopingOutput> {
  return predictStressAndSuggestCopingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStressAndSuggestCopingPrompt',
  input: {schema: PredictStressAndSuggestCopingInputSchema},
  output: {schema: PredictStressAndSuggestCopingOutputSchema},
  prompt: `You are an AI assistant designed to predict a user's stress and anxiety levels and suggest coping mechanisms.

  Analyze the user's mood history, lifestyle factors and recent events to predict upcoming stress or anxiety and suggest coping strategies.

  Mood History: {{{moodHistory}}}
  Lifestyle Factors: {{{lifestyleFactors}}}
  Recent Events: {{{recentEvents}}}

  Based on this information, predict the user's stress level, identify potential stressors, and suggest coping strategies.
  Ensure that the coping strategies are actionable and tailored to the user's specific circumstances.
  Return the predicted stress level, stressors, and coping strategies in the output schema.
`,
});

const predictStressAndSuggestCopingFlow = ai.defineFlow(
  {
    name: 'predictStressAndSuggestCopingFlow',
    inputSchema: PredictStressAndSuggestCopingInputSchema,
    outputSchema: PredictStressAndSuggestCopingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
