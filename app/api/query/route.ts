import { NextRequest, NextResponse } from 'next/server';
import { retrieveAndRerank } from '@/lib/retrieval';
import { generateAnswerWithCitations } from '@/lib/llm';

// Token cost estimation (rough estimates)
const EMBEDDING_COST_PER_1M_TOKENS = 0.02; // text-embedding-3-small
const LLM_INPUT_COST_PER_1M_TOKENS = 0.15; // gemini-1.5-flash input
const LLM_OUTPUT_COST_PER_1M_TOKENS = 0.60; // gemini-1.5-flash output

/**
 * Estimate token count (rough approximation: 1 token ≈ 4 characters)
 */
function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

/**
 * Calculate cost estimates
 */
function calculateCosts(
  queryTokens: number,
  contextTokens: number,
  outputTokens: number
) {
  const embeddingCost = (queryTokens / 1_000_000) * EMBEDDING_COST_PER_1M_TOKENS;
  const llmInputCost = ((queryTokens + contextTokens) / 1_000_000) * LLM_INPUT_COST_PER_1M_TOKENS;
  const llmOutputCost = (outputTokens / 1_000_000) * LLM_OUTPUT_COST_PER_1M_TOKENS;

  return {
    embeddingCost,
    llmInputCost,
    llmOutputCost,
    totalCost: embeddingCost + llmInputCost + llmOutputCost,
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      );
    }

    if (query.length < 3) {
      return NextResponse.json(
        { error: 'Query is too short (minimum 3 characters)' },
        { status: 400 }
      );
    }

    // Step 1: Retrieve and rerank documents
    const retrievalStartTime = Date.now();
    const { documents, retrievalCount, rerankedCount } = await retrieveAndRerank(query);
    const retrievalTime = Date.now() - retrievalStartTime;

    // Step 2: Generate answer with citations
    const llmStartTime = Date.now();
    const result = await generateAnswerWithCitations(query, documents);
    const llmTime = Date.now() - llmStartTime;

    // Step 3: Calculate metrics
    const totalTime = Date.now() - startTime;

    const queryTokens = estimateTokens(query);
    const contextTokens = documents.reduce(
      (sum, doc) => sum + estimateTokens(doc.content),
      0
    );
    const outputTokens = estimateTokens(result.answer);

    const costs = calculateCosts(queryTokens, contextTokens, outputTokens);

    // Prepare response
    const response = {
      answer: result.answer,
      citations: result.citations,
      sources: result.sources,
      hasAnswer: result.hasAnswer,
      metrics: {
        timing: {
          total: totalTime,
          retrieval: retrievalTime,
          llm: llmTime,
        },
        retrieval: {
          retrieved: retrievalCount,
          reranked: rerankedCount,
        },
        tokens: {
          query: queryTokens,
          context: contextTokens,
          output: outputTokens,
          total: queryTokens + contextTokens + outputTokens,
        },
        costs: {
          embedding: costs.embeddingCost,
          llmInput: costs.llmInputCost,
          llmOutput: costs.llmOutputCost,
          total: costs.totalCost,
          formatted: `$${costs.totalCost.toFixed(6)}`,
        },
      },
    };

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Query API error:', error);
    return NextResponse.json(
      {
        error: error.message || 'Internal server error',
        answer: 'An error occurred while processing your query.',
        sources: [],
        citations: [],
        hasAnswer: false,
      },
      { status: 500 }
    );
  }
}
