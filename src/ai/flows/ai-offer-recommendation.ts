'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending offers based on user history and preferences.
 *
 * - recommendOffers - A function that takes user browsing history and preferences as input and returns a list of recommended offers.
 * - RecommendOffersInput - The input type for the recommendOffers function.
 * - RecommendOffersOutput - The output type for the recommendOffers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendOffersInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('A comma separated list of the user recent viewed offers.'),
  userPreferences: z
    .string()
    .describe('A comma separated list of the user preferences.'),
});
export type RecommendOffersInput = z.infer<typeof RecommendOffersInputSchema>;

const RecommendOffersOutputSchema = z.object({
  recommendedOffers: z.array(z.string()).describe('A list of recommended offers based on user history and preferences.'),
});
export type RecommendOffersOutput = z.infer<typeof RecommendOffersOutputSchema>;

export async function recommendOffers(input: RecommendOffersInput): Promise<RecommendOffersOutput> {
  return recommendOffersFlow(input);
}

const recommendOffersPrompt = ai.definePrompt({
  name: 'recommendOffersPrompt',
  input: {schema: RecommendOffersInputSchema},
  output: {schema: RecommendOffersOutputSchema},
  prompt: `You are an expert in recommending products. Based on the user's browsing history and preferences, recommend a list of offers.

Browsing History: {{{browsingHistory}}}
User Preferences: {{{userPreferences}}}

Recommend relevant offers:`, 
});

const recommendOffersFlow = ai.defineFlow(
  {
    name: 'recommendOffersFlow',
    inputSchema: RecommendOffersInputSchema,
    outputSchema: RecommendOffersOutputSchema,
  },
  async input => {
    const {output} = await recommendOffersPrompt(input);
    return output!;
  }
);
