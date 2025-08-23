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

    const {output} = await ai.generate({
      model: 'googleai/gemini-2.0-flash',
      system: SystemPrompt,
      prompt: message,
      history: history,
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
        ]
      },
    });
    
    const text = output?.text;

    return {
      role: 'model',
      content: text || 'Sorry, I am not able to answer that.',
    };
  } catch (error: any) {
    console.error('Gemini API Error:', error);

    // Log more details about the error
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }

    // Check for specific error types
    if (error?.message?.includes('API_KEY_INVALID')) {
      return {
        role: 'model' as Role,
        content:
          'Invalid API key. Please check your GEMINI_API_KEY environment variable.',
      };
    }

    if (error?.message?.includes('Permission denied')) {
      return {
        role: 'model' as Role,
        content:
          'Permission denied. Please verify your API key has the correct permissions.',
      };
    }

    if (error?.message?.includes('QUOTA_EXCEEDED')) {
      return {
        role: 'model' as Role,
        content: 'API quota exceeded. Please check your usage limits.',
      };
    }

    return {
      role: 'model' as Role,
      content: `Error: ${
        error?.message || 'Unknown error occurred'
      }. Please try again.`,
    };
  }
}
