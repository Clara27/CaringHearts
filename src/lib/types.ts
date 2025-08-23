import {z} from 'genkit';

export type Role = 'user' | 'model';

export interface Message {
  role: Role;
  content: string;
}

export const ChatHistorySchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const ChatInputSchema = z.object({
  history: z.array(ChatHistorySchema),
  message: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;
