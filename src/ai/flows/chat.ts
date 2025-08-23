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
  try {
    const {history, message} = input;

    const formattedHistory = history?.map((msg) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      content: [{text: msg.content}],
    })) || [];

    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-pro',
      system: SystemPrompt,
      prompt: message,
      history: formattedHistory,
      config: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
      },
    });

    const text = output?.text;

    return {
      role: 'model' as Role,
      content: text || 'Sorry, I am not able to answer that.',
    };
  } catch (error: any) {
    console.error('Gemkit AI Error:', error);

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

    // Check for specific, user-friendly error messages
    if (errorMessage.includes('API_KEY_INVALID')) {
        return {
            role: 'model' as Role,
            content: 'The provided API key is invalid. Please check your GEMINI_API_KEY environment variable.',
        };
    }
    if (errorMessage.includes('QUOTA_EXCEEDED')) {
         return {
            role: 'model' as Role,
            content: 'The API quota has been exceeded. Please check your usage limits or try a different API key.',
        };
    }

    return {
      role: 'model' as Role,
      content: `An error occurred: ${errorMessage}. Please try again.`,
    };
  }
}
