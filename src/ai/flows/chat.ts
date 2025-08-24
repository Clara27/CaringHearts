
'use server';
/**
 * @fileoverview A chatbot flow that uses generative AI to respond to user messages.
 */
import {ai} from '@/ai/genkit';

export async function chat(message: string): Promise<string> {
  let output;
  
  try {
      // Attempt the generation
      const result = await ai.generate({
          model: 'googleai/gemini-1.5-flash-latest',
          prompt: message,
      });
      output = result.output;
      
  } catch (error: any) {
      // 🚨 CRITICAL: Log the full error here. This is what you need.
      console.error('API Call Failed with Error:', error);
      
      // Return a detailed error message to the user
      return `FATAL ERROR: The API call failed. Check your environment, API key, and firewall. Details: ${error.message || String(error)}`;
  }

  // After the try block, proceed with the logic
  const text = output?.text;
  
  if (!text) {
      // This is where you landed before. Now, check if the output object itself has any info
      console.warn('API returned non-null output, but text is missing. Full output:', JSON.stringify(output, null, 2));
      
      // This likely means a SAFETY block that wasn't caught by the previous logic
      return 'The model returned an output, but the generated text was null/undefined (likely blocked by safety filters or a timeout).';
  }
  
  return text; 
}
