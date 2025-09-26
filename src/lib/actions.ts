'use server';

import { handleCalculationError, type HandleCalculationErrorInput } from '@/ai/flows/intelligent-error-handling';

export async function getAIErrorMessage(input: HandleCalculationErrorInput): Promise<string> {
  try {
    const result = await handleCalculationError(input);
    return result.errorMessage;
  } catch (error) {
    console.error('Error getting AI error message:', error);
    // Provide a generic fallback message if the AI service fails
    if (input.errorType.toLowerCase().includes('division by zero')) {
        return "Error: Division by zero is not allowed.";
    }
    return 'Invalid expression. Please check your input and try again.';
  }
}
