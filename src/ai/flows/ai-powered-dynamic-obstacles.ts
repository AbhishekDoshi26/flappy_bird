'use server';
/**
 * @fileOverview This flow dynamically generates obstacle patterns for a game based on player performance.
 *
 * - generateObstaclePattern - A function that handles the obstacle pattern generation process.
 * - GenerateObstaclePatternInput - The input type for the generateObstaclePattern function.
 * - GenerateObstaclePatternOutput - The return type for the generateObstaclePattern function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateObstaclePatternInputSchema = z.object({
  score: z.number().describe('The player\'s current score.'),
  obstaclesAvoided: z
    .number()
    .describe('The total number of obstacles the player has successfully avoided.'),
  gameSpeed: z
    .number()
    .describe('The current speed of the game, influencing obstacle spacing and reaction time.'),
  playerPerformanceFeedback: z
    .string()
    .describe(
      'A summary of recent player performance, e.g., "player is doing well", "player struggled recently".'
    ),
});
export type GenerateObstaclePatternInput = z.infer<typeof GenerateObstaclePatternInputSchema>;

const GenerateObstaclePatternOutputSchema = z.object({
  gapYPosition: z
    .number()
    .min(0.1)
    .max(0.9)
    .describe('The Y-coordinate of the center of the gap between obstacles. Ranges from 0.1 (near top) to 0.9 (near bottom) to ensure visibility.'),
  gapHeightPercentage: z
    .number()
    .min(0.1)
    .max(0.4)
    .describe('The height of the gap as a percentage of the total screen height. Ranges from 0.1 (small gap, harder) to 0.4 (large gap, easier).'),
  difficultySuggestion: z
    .enum(['easier', 'same', 'harder'])
    .describe('Suggestion for the next difficulty adjustment based on the generated pattern and player performance.'),
});
export type GenerateObstaclePatternOutput = z.infer<typeof GenerateObstaclePatternOutputSchema>;

export async function generateObstaclePattern(
  input: GenerateObstaclePatternInput
): Promise<GenerateObstaclePatternOutput> {
  return generateObstaclePatternFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateObstaclePatternPrompt',
  input: {schema: GenerateObstaclePatternInputSchema},
  output: {schema: GenerateObstaclePatternOutputSchema},
  prompt: `You are an AI game designer generating obstacle patterns for a \"tap to fly\" style game.

Based on the player's current performance, score, and game speed, your goal is to dynamically generate a challenging and engaging obstacle pattern.

Player's current score: {{{score}}}
Obstacles successfully avoided: {{{obstaclesAvoided}}}
Game speed: {{{gameSpeed}}}
Recent player performance feedback: {{{playerPerformanceFeedback}}}

Consider the following rules for generating the pattern:
1.  If the player is performing exceptionally well ('doing well'), create a harder challenge. This means a smaller gap or a more extreme vertical position for the gap (closer to top or bottom).
2.  If the player is struggling ('struggled recently'), create an easier pattern. This means a larger gap or a more central vertical position for the gap.
3.  If performance is moderate or 'same', maintain a similar challenge level.
4.  The 'gapYPosition' should be a floating-point number between 0.1 and 0.9. 0.1 is close to the top, 0.9 is close to the bottom.
5.  The 'gapHeightPercentage' should be a floating-point number between 0.1 (small gap, more difficult) and 0.4 (large gap, easier).
6.  Based on the pattern you generate, provide a 'difficultySuggestion' ('easier', 'same', 'harder') to inform further game adjustments.

Generate the obstacle pattern in the specified JSON format.`,
});

const generateObstaclePatternFlow = ai.defineFlow(
  {
    name: 'generateObstaclePatternFlow',
    inputSchema: GenerateObstaclePatternInputSchema,
    outputSchema: GenerateObstaclePatternOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate obstacle pattern.');
    }
    return output;
  }
);
