'use server';

/**
 * @fileOverview Interactive lens guide flow.
 *
 * This file defines a Genkit flow that takes user input about their needs and preferences
 * and recommends suitable lenses (single vision, progressive, blue light, etc.).
 *
 * @remarks
 * - interactiveLensGuide - A function that handles the lens recommendation process.
 * - InteractiveLensGuideInput - The input type for the interactiveLensGuide function.
 * - InteractiveLensGuideOutput - The return type for the interactiveLensGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractiveLensGuideInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  readingNeeds: z.string().describe('The user reading needs e.g. reading, computer work, etc.'),
  lifestyle: z.string().describe('The user lifestyle e.g. active, indoor, outdoor, etc.'),
  screenTime: z.string().describe('Average daily screen time (hours).'),
  eyeCondition: z
    .string()
    .describe(
      'Any existing eye conditions (e.g., nearsightedness, farsightedness, astigmatism). If none, say "none".'
    ),
});
export type InteractiveLensGuideInput = z.infer<typeof InteractiveLensGuideInputSchema>;

const InteractiveLensGuideOutputSchema = z.object({
  recommendedLenses: z
    .array(z.string())
    .describe(
      'A list of recommended lens types based on the user input (e.g., Single Vision, Progressive, Blue Light Blocking).' + ' Explain the reasons for each recommendation briefly.'
    ),
});
export type InteractiveLensGuideOutput = z.infer<typeof InteractiveLensGuideOutputSchema>;

export async function interactiveLensGuide(input: InteractiveLensGuideInput): Promise<InteractiveLensGuideOutput> {
  return interactiveLensGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interactiveLensGuidePrompt',
  input: {schema: InteractiveLensGuideInputSchema},
  output: {schema: InteractiveLensGuideOutputSchema},
  prompt: `You are an expert optician who provides lens recommendations based on user needs and lifestyle.

  Based on the information below, recommend the most suitable lens types. Explain the reasons for each recommendation briefly.

  User Age: {{{age}}}
  Reading Needs: {{{readingNeeds}}}
  Lifestyle: {{{lifestyle}}}
  Screen Time: {{{screenTime}}} hours
  Existing Eye Condition: {{{eyeCondition}}}

  Provide your recommendations in a structured format.
  `,
});

const interactiveLensGuideFlow = ai.defineFlow(
  {
    name: 'interactiveLensGuideFlow',
    inputSchema: InteractiveLensGuideInputSchema,
    outputSchema: InteractiveLensGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
