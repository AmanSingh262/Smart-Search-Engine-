import { GoogleGenerativeAI } from '@google/generative-ai';
import { SearchResult } from './supabase';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');

export interface AnswerWithCitations {
  answer: string;
  citations: number[];
  sources: Array<{
    index: number;
    content: string;
    metadata: any;
  }>;
  hasAnswer: boolean;
}

/**
 * Create a prompt template for grounded answering with citations
 */
function createPromptWithContext(query: string, contexts: SearchResult[]): string {
  const contextStr = contexts
    .map((ctx, idx) => `[${idx + 1}] ${ctx.content}`)
    .join('\n\n');

  return `You are a helpful AI assistant. Answer the user's question using ONLY the information provided in the context below.

CRITICAL INSTRUCTIONS:
1. Use ONLY information from the provided context to answer the question.
2. Use inline citations like [1], [2], [3] etc. to reference specific sources.
3. If the answer requires information from multiple sources, cite all relevant sources.
4. If the context does not contain enough information to answer the question, respond with: "I don't have enough information to answer this question based on the provided context."
5. Be concise and direct in your answer.
6. Do not make up information or use external knowledge.

CONTEXT:
${contextStr}

QUESTION: ${query}

ANSWER:`;
}

/**
 * Extract citation numbers from the answer text
 */
function extractCitations(answer: string): number[] {
  const citationPattern = /\[(\d+)\]/g;
  const citations = new Set<number>();
  let match;

  while ((match = citationPattern.exec(answer)) !== null) {
    citations.add(parseInt(match[1], 10));
  }

  return Array.from(citations).sort((a, b) => a - b);
}

/**
 * Generate answer using Gemini with citations
 */
export async function generateAnswerWithCitations(
  query: string,
  contexts: SearchResult[]
): Promise<AnswerWithCitations> {
  try {
    if (contexts.length === 0) {
      return {
        answer: "I don't have any relevant information to answer this question. Please upload documents first.",
        citations: [],
        sources: [],
        hasAnswer: false,
      };
    }

    // Create prompt
    const prompt = createPromptWithContext(query, contexts);

    // Call Gemini API with Fallback Strategy
    // We try multiple models in order of preference until one works
    const modelsToTry = [
      'gemini-2.0-flash',
      'gemini-2.0-flash-exp',
      'gemini-2.0-flash-lite-preview-02-05',
      'gemini-flash-latest'
    ];
    
    let answer = '';
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting generation with model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        answer = result.response.text();
        console.log(`✅ Success with model: ${modelName}`);
        break; // Success!
      } catch (e: any) {
        console.warn(`❌ Failed with ${modelName}:`, e.message);
        lastError = e;
        
        // If 429 (Rate Limit), wait a bit before next try
        if (e.message.includes('429')) {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }
    }

    if (!answer) {
      throw lastError || new Error('All models failed to generate content');
    }

    // Extract citations
    const citations = extractCitations(answer);

    // Check if it's a no-answer case
    const hasAnswer = !answer.toLowerCase().includes("don't have enough information");

    // Prepare sources
    const sources = contexts.map((ctx, idx) => ({
      index: idx + 1,
      content: ctx.content,
      metadata: ctx.metadata,
    }));

    return {
      answer,
      citations,
      sources,
      hasAnswer,
    };
  } catch (error: any) {
    console.error('Error generating answer:', error);
    throw new Error(`Failed to generate answer: ${error.message}`);
  }
}

/**
 * Alternative: Use OpenAI GPT-4o-mini (commented out, can be swapped in)
 */
/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateAnswerWithCitationsOpenAI(
  query: string,
  contexts: SearchResult[]
): Promise<AnswerWithCitations> {
  try {
    if (contexts.length === 0) {
      return {
        answer: "I don't have any relevant information to answer this question.",
        citations: [],
        sources: [],
        hasAnswer: false,
      };
    }

    const prompt = createPromptWithContext(query, contexts);

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that answers questions based only on the provided context.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const answer = response.choices[0].message.content || '';
    const citations = extractCitations(answer);
    const hasAnswer = !answer.toLowerCase().includes("don't have enough information");

    const sources = contexts.map((ctx, idx) => ({
      index: idx + 1,
      content: ctx.content,
      metadata: ctx.metadata,
    }));

    return {
      answer,
      citations,
      sources,
      hasAnswer,
    };
  } catch (error: any) {
    console.error('Error generating answer:', error);
    throw new Error(`Failed to generate answer: ${error.message}`);
  }
}
*/
