'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending themed slot games to users based on their playing history.
 *
 * - recommendThemedGames - A function that takes user play history as input and returns a list of recommended game themes.
 * - RecommendThemedGamesInput - The input type for the recommendThemedGames function, containing user play history.
 * - RecommendThemedGamesOutput - The output type for the recommendThemedGames function, containing a list of recommended game themes.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendThemedGamesInputSchema = z.object({
  userPlayHistory: z
    .string()
    .describe(
      'A string representing the user play history, including the themes and frequency of played games.'
    ),
});

export type RecommendThemedGamesInput = z.infer<typeof RecommendThemedGamesInputSchema>;

const RecommendThemedGamesOutputSchema = z.object({
  recommendedThemes: z
    .array(z.string())
    .describe('A list of recommended slot game themes based on user history.'),
});

export type RecommendThemedGamesOutput = z.infer<typeof RecommendThemedGamesOutputSchema>;

export async function recommendThemedGames(input: RecommendThemedGamesInput): Promise<RecommendThemedGamesOutput> {
  return recommendThemedGamesFlow(input);
}

const recommendThemedGamesPrompt = ai.definePrompt({
  name: 'recommendThemedGamesPrompt',
  input: {schema: RecommendThemedGamesInputSchema},
  output: {schema: RecommendThemedGamesOutputSchema},
  prompt: `Based on the following user play history: {{{userPlayHistory}}}, recommend a list of slot game themes that the user might enjoy. Please provide the themes as a simple list.`, 
});

const recommendThemedGamesFlow = ai.defineFlow(
  {
    name: 'recommendThemedGamesFlow',
    inputSchema: RecommendThemedGamesInputSchema,
    outputSchema: RecommendThemedGamesOutputSchema,
  },
  async input => {
    const {output} = await recommendThemedGamesPrompt(input);
    return output!;
  }
);
