'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export async function chat(message: string): Promise<string> {
  const {output} = await ai.generate({
    model: 'googleai/gemini-1.5-flash-latest',
    prompt: message,
  });

  return output?.text ?? "The model returned a null or undefined response.";
}
