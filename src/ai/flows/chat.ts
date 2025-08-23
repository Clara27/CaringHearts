'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */

import {ai} from '@/ai/genkit';
import {generate} from 'genkit';
import type {Message, Role, ChatInput, ChatOutput} from '@/lib/types';
import {ChatInputSchema, ChatOutputSchema} from '@/lib/types';

export async function chat(input: ChatInput): Promise<ChatOutput> {
  const history = input.history.map((message) => ({
    role: message.role as 'user' | 'model',
    content: [{text: message.content}],
  }));

  const {output} = await generate({
    model: ai.model('googleai/gemini-2.0-flash'),
    prompt: input.message,
    history: history,
  });

  return {
    role: 'model' as Role,
    content: output?.text ?? 'Sorry, I am not able to answer that.',
  };
}
