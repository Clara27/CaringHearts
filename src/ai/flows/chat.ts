
'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';

export async function chat(message: string): Promise<string> {
  const result = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: message,
  });
  
  // In Genkit v1.x, the text is directly on the result object.
  // This is the correct way to access it.
  const text = result.text;

  if (!text) {
      // If the text is still null, we have a genuine issue with the API response
      // that isn't being caught as an error.
      console.error('API call succeeded but returned no text. Full response:', JSON.stringify(result, null, 2));
      return 'The model returned a response, but it contained no text. This may be due to a content filter.';
  }
  
  return text; 
}
