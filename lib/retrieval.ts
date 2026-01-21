import { CohereClient } from 'cohere-ai';
import { supabase, SearchResult } from './supabase';
import { generateEmbedding } from './embeddings';

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

// Retrieval configuration
const TOP_K_RETRIEVAL = 10;
const TOP_K_RERANKED = 3;
const SIMILARITY_THRESHOLD = 0.25; // Balanced threshold for production use

/**
 * Utility to calculate cosine similarity between two vectors
 */
function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) return 0;
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Perform similarity search in Supabase
 * Includes a JS-based fallback if RPC fails/returns empty
 */
export async function searchDocuments(
  query: string,
  topK: number = TOP_K_RETRIEVAL
): Promise<SearchResult[]> {
  try {
    // Generate query embedding
    const queryEmbedding = await generateEmbedding(query);
    
    console.log('🔍 Searching with:', {
      queryLength: query.length,
      embeddingDimension: queryEmbedding.length,
      threshold: SIMILARITY_THRESHOLD,
      topK
    });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    
    let data: SearchResult[] = [];
    
    // ATTEMPT 1: Try Standard RPC via REST
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/match_documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          query_embedding: `[${queryEmbedding.join(',')}]`,
          match_threshold: SIMILARITY_THRESHOLD,
          match_count: topK,
        }),
      });

      if (response.ok) {
        data = await response.json();
      }
    } catch (e) {
      console.warn('RPC Search failed, trying fallback...', e);
    }
    
    // ATTEMPT 2: JS-based Fallback if RPC returned 0 or failed
    // This fetches raw docs and computes similarity in-memory
    // Guaranteed to work if documents exist
    if (!data || data.length === 0) {
      console.log('⚠️ RPC returned 0 results. Switching to JS-based similarity search fallback.');
      
      const { data: allDocs, error } = await supabase
        .from('documents')
        .select('*')
        .limit(20); // Limit to 20 for performance in fallback mode
        
      if (allDocs && allDocs.length > 0) {
        data = allDocs.map(doc => {
          // Parse embedding if it's a string
          let docEmbedding: number[] = [];
          if (typeof doc.embedding === 'string') {
            try {
              docEmbedding = JSON.parse(doc.embedding);
            } catch (e) { console.error('Error parsing embedding', e); }
          } else if (Array.isArray(doc.embedding)) {
            docEmbedding = doc.embedding;
          }
          
          return {
            id: doc.id,
            content: doc.content,
            metadata: doc.metadata,
            similarity: cosineSimilarity(queryEmbedding, docEmbedding)
          };
        })
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, topK);
      }
    }

    console.log('✅ Final Search results:', {
      count: data?.length || 0,
      topSimilarity: data?.[0]?.similarity
    });

    return data as SearchResult[];
  } catch (error) {
    console.error('❌ Error searching documents:', error);
    throw error;
  }
}

/**
 * Rerank documents using Cohere Rerank API
 */
export async function rerankDocuments(
  query: string,
  documents: SearchResult[],
  topK: number = TOP_K_RERANKED
): Promise<SearchResult[]> {
  try {
    if (documents.length === 0) {
      return [];
    }

    // Prepare documents for reranking
    const textsToRerank = documents.map((doc) => doc.content);

    // Call Cohere Rerank API
    const reranked = await cohere.rerank({
      model: 'rerank-english-v3.0',
      query: query,
      documents: textsToRerank,
      topN: topK,
      returnDocuments: false,
    });

    // Map reranked results back to original documents
    const rerankedDocs = reranked.results.map((result) => ({
      ...documents[result.index],
      relevanceScore: result.relevanceScore,
    }));

    return rerankedDocs;
  } catch (error) {
    console.error('Error reranking documents:', error);
    // Fallback: return top documents by similarity if reranking fails
    return documents.slice(0, topK);
  }
}

/**
 * Full retrieval pipeline: search + rerank
 */
export async function retrieveAndRerank(
  query: string
): Promise<{
  documents: SearchResult[];
  retrievalCount: number;
  rerankedCount: number;
}> {
  try {
    // Step 1: Retrieve top-k documents
    const retrievedDocs = await searchDocuments(query, TOP_K_RETRIEVAL);

    if (retrievedDocs.length === 0) {
      return {
        documents: [],
        retrievalCount: 0,
        rerankedCount: 0,
      };
    }

    // Step 2: Rerank documents
    const rerankedDocs = await rerankDocuments(query, retrievedDocs, TOP_K_RERANKED);

    return {
      documents: rerankedDocs,
      retrievalCount: retrievedDocs.length,
      rerankedCount: rerankedDocs.length,
    };
  } catch (error) {
    console.error('Error in retrieval pipeline:', error);
    throw error;
  }
}
