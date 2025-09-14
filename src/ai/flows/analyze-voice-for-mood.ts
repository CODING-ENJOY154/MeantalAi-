'use server';

/**
 * @fileOverview Analyzes voice tone to detect user mood and suggests interventions.
 *
 * - analyzeVoiceForMood - Analyzes voice data to determine mood.
 * - AnalyzeVoiceForMoodInput - The input type for the analyzeVoiceForMood function.
 * - AnalyzeVoiceForMoodOutput - The return type for the analyzeVoiceForMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const AnalyzeVoiceForMoodInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'Audio data URI in WAV format, including MIME type and Base64 encoding. Expected format: \'data:audio/wav;base64,<encoded_data>\'.'      
    ),
});
export type AnalyzeVoiceForMoodInput = z.infer<typeof AnalyzeVoiceForMoodInputSchema>;

const AnalyzeVoiceForMoodOutputSchema = z.object({
  mood: z.string().describe('The detected mood from the voice analysis.'),
  suggestedInterventions: z
    .array(z.string())
    .describe('Suggested interventions based on the detected mood.'),
});
export type AnalyzeVoiceForMoodOutput = z.infer<typeof AnalyzeVoiceForMoodOutputSchema>;

export async function analyzeVoiceForMood(
  input: AnalyzeVoiceForMoodInput
): Promise<AnalyzeVoiceForMoodOutput> {
  return analyzeVoiceForMoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeVoiceForMoodPrompt',
  input: {schema: AnalyzeVoiceForMoodInputSchema},
  output: {schema: AnalyzeVoiceForMoodOutputSchema},
  prompt: `You are an AI trained to analyze voice tone and detect mood.

  Analyze the provided audio data and determine the user's mood. Based on the detected mood, suggest relevant interventions to help the user.

  Audio Data: {{media url=audioDataUri}}
  
  Format your response as a JSON object with \"mood\" and \"suggestedInterventions\" fields.
  `,
});

const analyzeVoiceForMoodFlow = ai.defineFlow(
  {
    name: 'analyzeVoiceForMoodFlow',
    inputSchema: AnalyzeVoiceForMoodInputSchema,
    outputSchema: AnalyzeVoiceForMoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
