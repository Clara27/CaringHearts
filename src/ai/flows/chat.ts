'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export async function chat(message: string): Promise<string> {
  try {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: message,
    });

    const text = output?.text;

    if (!text) {
      return 'The API returned an empty response. This might be due to content filtering or a temporary issue. Please try rephrasing your question.';
    }

    return text;
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return `Sorry, an error occurred: ${
      error.message || 'Unknown error'
    }. Please check the server logs for details.`;
  }
}
