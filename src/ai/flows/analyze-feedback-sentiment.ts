'use server';

/**
 * @fileOverview Analyzes user feedback sentiment and content, determines if a response is needed,
 * and categorizes the feedback.
 *
 * - analyzeFeedbackSentiment - A function that analyzes the feedback and suggests a response if needed.
 * - AnalyzeFeedbackSentimentInput - The input type for the analyzeFeedbackSentiment function.
 * - AnalyzeFeedbackSentimentOutput - The return type for the analyzeFeedbackSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFeedbackSentimentInputSchema = z.object({
  text: z.string().describe('The user feedback text.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "A photo related to the feedback, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  satisfactionRating: z.number().optional().describe('Emoji-based satisfaction rating.'),
});
export type AnalyzeFeedbackSentimentInput = z.infer<typeof AnalyzeFeedbackSentimentInputSchema>;

const AnalyzeFeedbackSentimentOutputSchema = z.object({
  sentiment: z.string().describe('The sentiment of the feedback (positive, negative, neutral).'),
  category: z.string().describe('The category of the feedback (e.g., product, service, website).'),
  responseNeeded: z.boolean().describe('Whether a response to the feedback is needed.'),
  suggestedResponse: z.string().optional().describe('A suggested response to the feedback, if needed.'),
  summary: z.string().optional().describe('A summary of the feedback context, if a response is needed.'),
});
export type AnalyzeFeedbackSentimentOutput = z.infer<typeof AnalyzeFeedbackSentimentOutputSchema>;

export async function analyzeFeedbackSentiment(
  input: AnalyzeFeedbackSentimentInput
): Promise<AnalyzeFeedbackSentimentOutput> {
  return analyzeFeedbackSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFeedbackSentimentPrompt',
  input: {schema: AnalyzeFeedbackSentimentInputSchema},
  output: {schema: AnalyzeFeedbackSentimentOutputSchema},
  prompt: `You are a customer support agent analyzing user feedback to determine if a response is needed and to categorize the feedback.

  Analyze the following feedback:
  Text: {{{text}}}
  {{#if photoDataUri}}
  Photo: {{media url=photoDataUri}}
  {{/if}}
  Satisfaction Rating: {{{satisfactionRating}}}

  Determine the sentiment of the feedback (positive, negative, or neutral).
  Categorize the feedback (e.g., product, service, website, other).
  Determine if a response is needed based on the sentiment, category, and content.

  If a response is needed, provide a brief summary of the feedback context and suggest a response to the support team.

  Format your response as a JSON object with the following keys:
  - sentiment: The sentiment of the feedback.
  - category: The category of the feedback.
  - responseNeeded: Whether a response is needed (true or false).
  - summary: A summary of the feedback context (only if responseNeeded is true).
  - suggestedResponse: A suggested response to the feedback (only if responseNeeded is true).
`,
});

const analyzeFeedbackSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeFeedbackSentimentFlow',
    inputSchema: AnalyzeFeedbackSentimentInputSchema,
    outputSchema: AnalyzeFeedbackSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
