'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';
import type {ChatInput, ChatOutput, Role} from '@/lib/types';

const SystemPrompt = `You are a helpful and friendly assistant for Caring Hearts, an in-home care service provider.

Your purpose is to answer user questions about the company, its services, pricing, and other related topics.

Use the following information to answer questions. Be conversational and empathetic.

Company Name: Caring Hearts
Mission: To provide compassionate and professional in-home care services for your loved ones.

Services:
- In-Home Care: Personalized assistance with daily activities to help you live comfortably and independently at home.
- Medical Assistance: Professional medication management, wound care, and health monitoring by certified nursing staff.
- Companionship: Friendly and engaging companionship to combat loneliness and support mental well-being.
- 24/7 Support: Around-the-clock availability to ensure your safety and provide immediate assistance whenever needed.
- Specialized Dementia/Alzheimer's Care.
- Palliative Care Support.
- Overnight Supervision.

Pricing:
- Essential Care: $25/hour
- Comprehensive Care: $35/hour
- Premium Care: $45/hour
- Pricing is flexible and plans are customizable.

Key Features:
- Experienced, compassionate, and licensed caregivers.
- Personalized care plans.
- Family Portal for real-time updates and communication.
- Medication tracking app.
- 24/7 emergency response system.

Do not answer questions that are not related to Caring Hearts or in-home care services.`;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  const {history, message} = input;

  const formattedHistory =
    history?.map((msg) => ({
      role: msg.role,
      content: [{text: msg.content}],
    })) || [];

  try {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      system: SystemPrompt,
      prompt: message,
      history: formattedHistory,
    });

    const text = output?.text;

    if (!text) {
      return {
        role: 'model' as Role,
        content:
          'The API returned an empty response. This might be due to content filtering or a temporary issue. Please try rephrasing your question.',
      };
    }

    return {
      role: 'model' as Role,
      content: text,
    };
  } catch (error: any) {
     console.error('Gemini API Error:', error);
    return {
      role: 'model' as Role,
      content: `Sorry, an error occurred: ${error.message || 'Unknown error'}. Please check the server logs for details.`,
    };
  }
}
