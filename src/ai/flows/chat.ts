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
    config: {
      safetySettings: [
        {
          category: 'HARM_CATEGORY_HATE_SPEECH',
          threshold: 'BLOCK_NONE',
        },
        {
          category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
          threshold: 'BLOCK_NONE',
        },
        {
          category: 'HARM_CATEGORY_HARASSMENT',
          threshold: 'BLOCK_NONE',
        },
        {
          category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
          threshold: 'BLOCK_NONE',
        },
      ],
    },
  });

  const text = output?.text;

  if (!text) {
    // This part of the code should now be less likely to be reached
    // unless the API legitimately returns an empty string for other reasons.
    return 'The API returned an empty response. This might be due to content filtering or a temporary issue. Please try rephrasing your question.';
  }

  return text;
}
