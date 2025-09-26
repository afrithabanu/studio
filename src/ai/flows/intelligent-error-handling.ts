'use server';

/**
 * @fileOverview An intelligent error handling AI agent for a calculator application.
 *
 * - handleCalculationError - A function that handles the calculation error process.
 * - HandleCalculationErrorInput - The input type for the handleCalculationError function.
 * - HandleCalculationErrorOutput - The return type for the handleCalculationError function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleCalculationErrorInputSchema = z.object({
  expression: z.string().describe('The mathematical expression that caused the error.'),
  errorType: z.string().describe('The type of error that occurred (e.g., division by zero, invalid input).'),
});
export type HandleCalculationErrorInput = z.infer<typeof HandleCalculationErrorInputSchema>;

const HandleCalculationErrorOutputSchema = z.object({
  errorMessage: z.string().describe('A user-friendly explanation of the error and how to correct it.'),
});
export type HandleCalculationErrorOutput = z.infer<typeof HandleCalculationErrorOutputSchema>;

export async function handleCalculationError(input: HandleCalculationErrorInput): Promise<HandleCalculationErrorOutput> {
  return handleCalculationErrorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'handleCalculationErrorPrompt',
  input: {schema: HandleCalculationErrorInputSchema},
  output: {schema: HandleCalculationErrorOutputSchema},
  prompt: `You are an intelligent error handler for a scientific calculator application.

You receive a mathematical expression and the type of error that occurred during its evaluation.
Your task is to provide a clear, user-friendly explanation of the error and suggest how the user can correct their input.

Expression: {{{expression}}}
Error Type: {{{errorType}}}

Provide an explanation of the error that is easy to understand for someone who may not be familiar with advanced mathematics.
Suggest specific steps the user can take to avoid the error in the future.
`,
});

const handleCalculationErrorFlow = ai.defineFlow(
  {
    name: 'handleCalculationErrorFlow',
    inputSchema: HandleCalculationErrorInputSchema,
    outputSchema: HandleCalculationErrorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
