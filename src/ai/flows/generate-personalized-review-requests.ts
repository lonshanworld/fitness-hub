'use server';

/**
 * @fileOverview Generates personalized review request messages based on customer activity data.
 *
 * - generatePersonalizedReviewRequest - A function that generates personalized review request messages.
 * - GeneratePersonalizedReviewRequestInput - The input type for the generatePersonalizedReviewRequest function.
 * - GeneratePersonalizedReviewRequestOutput - The return type for the generatePersonalizedReviewRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedReviewRequestInputSchema = z.object({
  customerName: z.string().describe('The name of the customer.'),
  lastActivity: z.string().describe('Description of the customer\'s last activity (e.g., recent class attended, service purchased).'),
  daysSinceLastActivity: z.number().describe('The number of days since the customer\'s last activity.'),
  averageRating: z.number().optional().describe('The average rating given by the customer in past reviews, if available.'),
});
export type GeneratePersonalizedReviewRequestInput = z.infer<
  typeof GeneratePersonalizedReviewRequestInputSchema
>;

const GeneratePersonalizedReviewRequestOutputSchema = z.object({
  reviewRequestMessage: z
    .string()
    .describe('A personalized message to encourage the customer to leave a review.'),
});
export type GeneratePersonalizedReviewRequestOutput = z.infer<
  typeof GeneratePersonalizedReviewRequestOutputSchema
>;

export async function generatePersonalizedReviewRequest(
  input: GeneratePersonalizedReviewRequestInput
): Promise<GeneratePersonalizedReviewRequestOutput> {
  return generatePersonalizedReviewRequestFlow(input);
}

const generatePersonalizedReviewRequestPrompt = ai.definePrompt({
  name: 'generatePersonalizedReviewRequestPrompt',
  input: {schema: GeneratePersonalizedReviewRequestInputSchema},
  output: {schema: GeneratePersonalizedReviewRequestOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized review request messages for a fitness hub.

  Based on the following customer activity data, create a compelling and personalized message to encourage the customer to leave a review.

  Customer Name: {{{customerName}}}
  Last Activity: {{{lastActivity}}}
  Days Since Last Activity: {{{daysSinceLastActivity}}}
  Average Rating (if available): {{#if averageRating}}{{{averageRating}}}{{else}}Not available{{/if}}

  The message should be friendly, concise, and highlight the value of their feedback. Aim for a message that is likely to result in a positive review.
  The message should be no more than two sentences long.
  Do not include any salutations or closings like "Dear" or "Sincerely".
  `,
});

const generatePersonalizedReviewRequestFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedReviewRequestFlow',
    inputSchema: GeneratePersonalizedReviewRequestInputSchema,
    outputSchema: GeneratePersonalizedReviewRequestOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedReviewRequestPrompt(input);
    return output!;
  }
);
