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

    // Ensure history is in the correct format for Genkit
    const formattedHistory = history?.map((msg) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      content: [{text: msg.content}],
    })) || [];

    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-pro', // Use stable model instead
      system: SystemPrompt,
      prompt: message,
      history: formattedHistory,
      config: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        // Simplified safety settings - remove if causing issues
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
    
    if (!text) {
      return {
        role: 'model' as Role,
        content: 'The API returned an empty response. This might be due to content filtering or a temporary issue. Please try rephrasing your question.',
      };
    }

    return {
      role: 'model' as Role,
      content: text,
    };
  } catch (error: any) {
    console.error('Genkit AI Error:', error);

    // Log the full error object to see what's actually happening
    console.error('Full error object:', JSON.stringify(error, null, 2));

    // Log more details about the error
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }

    // Check for specific error types
    if (error?.message?.includes('API_KEY_INVALID') || error?.message?.includes('invalid api key')) {
      return {
        role: 'model' as Role,
        content: 'Invalid API key. Please check your GEMINI_API_KEY environment variable.',
      };
    }

    if (error?.message?.includes('Permission denied') || error?.message?.includes('PERMISSION_DENIED')) {
      return {
        role: 'model' as Role,
        content: 'Permission denied. Please verify your API key has the correct permissions.',
      };
    }

    if (error?.message?.includes('QUOTA_EXCEEDED') || error?.message?.includes('quota')) {
      return {
        role: 'model' as Role,
        content: 'API quota exceeded. Please check your usage limits.',
      };
    }

    if (error?.message?.includes('model not found') || error?.message?.includes('MODEL_NOT_FOUND')) {
      return {
        role: 'model' as Role,
        content: 'Model not available. Please try again later.',
      };
    }

    return {
      role: 'model' as Role,
      content: `Error: ${error?.message || 'Unknown error occurred'}. Please try again.`,
    };
  }
}

// Alternative minimal version for debugging
export async function chatMinimal(input: ChatInput): Promise<ChatOutput> {
  try {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-pro',
      system: SystemPrompt,
      prompt: input.message,
      // Remove history temporarily for debugging
      // Remove config temporarily for debugging
    });

    return {
      role: 'model' as Role,
      content: output?.text || 'Sorry, I am not able to answer that.',
    };
  } catch (error: any) {
    console.error('Minimal chat error:', error);
    return {
      role: 'model' as Role,
      content: `Debug Error: ${error?.message || 'Unknown error'}`,
    };
  }
}
