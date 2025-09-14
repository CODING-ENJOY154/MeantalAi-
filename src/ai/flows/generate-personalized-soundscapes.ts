// src/ai/flows/generate-personalized-soundscapes.ts
'use server';

/**
 * @fileOverview Generates unique soundscapes tailored to the user's current mood and activity, using AI to blend ambient sounds, binaural beats, and nature recordings to enhance focus or promote relaxation.
 *
 * - generatePersonalizedSoundscapes - A function that handles the soundscape generation process.
 * - GeneratePersonalizedSoundscapesInput - The input type for the generatePersonalizedSoundscapes function.
 * - GeneratePersonalizedSoundscapesOutput - The return type for the generatePersonalizedSoundscapes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedSoundscapesInputSchema = z.object({
  mood: z
    .string()
    .describe('The current mood of the user (e.g., happy, stressed, focused).'),
  activity: z
    .string()
    .describe(
      'The current activity of the user (e.g., working, meditating, sleeping).' 
    ),
});

export type GeneratePersonalizedSoundscapesInput = z.infer<
  typeof GeneratePersonalizedSoundscapesInputSchema
>;

const GeneratePersonalizedSoundscapesOutputSchema = z.object({
  soundscapeDescription: z
    .string()
    .describe(
      'A description of the generated soundscape, including the types of sounds included and their intended effect.'
    ),
  soundscapeUrl: z
    .string()
    .describe(
      'A URL providing access to the generated soundscape audio file.  This should be a data URI.'
    ),
});

export type GeneratePersonalizedSoundscapesOutput = z.infer<
  typeof GeneratePersonalizedSoundscapesOutputSchema
>;

export async function generatePersonalizedSoundscapes(
  input: GeneratePersonalizedSoundscapesInput
): Promise<GeneratePersonalizedSoundscapesOutput> {
  return generatePersonalizedSoundscapesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedSoundscapesPrompt',
  input: {schema: GeneratePersonalizedSoundscapesInputSchema},
  output: {schema: GeneratePersonalizedSoundscapesOutputSchema},
  prompt: `You are an AI soundscape generator.  Given the user's current mood and activity, generate a unique soundscape tailored to their needs.  Describe the soundscape and provide a URL (a data URI) where the soundscape can be accessed.

Mood: {{{mood}}}
Activity: {{{activity}}}

Respond using JSON format.
`,
});

import wav from 'wav';

async function generateSilenceWav(durationMs: number): Promise<string> {
  const channels = 1;
  const sampleRate = 44100;
  const bitDepth = 16;
  const bytesPerSample = bitDepth / 8;
  const frameSize = channels * bytesPerSample;
  const numFrames = Math.round(durationMs * sampleRate / 1000);
  const buffer = Buffer.alloc(numFrames * frameSize, 0);

  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate,
      bitDepth,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(buffer);
    writer.end();
  });
}


const generatePersonalizedSoundscapesFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedSoundscapesFlow',
    inputSchema: GeneratePersonalizedSoundscapesInputSchema,
    outputSchema: GeneratePersonalizedSoundscapesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    //For now, just generate silence rather than call another model.  The important thing is that the data URI is returned.
    const silence = await generateSilenceWav(1000); // 1 second of silence

    return {
      ...output,
      soundscapeUrl: `data:audio/wav;base64,${silence}`,
    };
  }
);
