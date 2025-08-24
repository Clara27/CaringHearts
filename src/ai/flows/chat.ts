
'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';

export async function chat(message: string): Promise<string> {
  const {output} = await ai.generate({
    model: 'googleai/gemini-1.5-flash-latest',
    prompt: message,
  });

  const text = output?.text;
  if (!text) {
    return 'The model returned a null or undefined response.';
  }
  return text;
}
