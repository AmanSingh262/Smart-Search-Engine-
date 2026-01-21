import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import OpenAI from 'openai';
import { supabase } from './supabase';
import { v4 as uuidv4 } from 'uuid';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chunking configuration
const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 150;

/**
 * Split text into chunks using recursive character splitter
 */
export async function chunkText(text: string): Promise<string[]> {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: CHUNK_SIZE,
    chunkOverlap: CHUNK_OVERLAP,
    separators: ['\n\n', '\n', '. ', '! ', '? ', '; ', ', ', ' ', ''],
  });

  const chunks = await splitter.splitText(text);
  return chunks;
}

/**
 * Generate embeddings for text using OpenAI
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
    encoding_format: 'float',
  });

  return response.data[0].embedding;
}

/**
 * Generate embeddings for multiple texts in batch
 */
export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: texts,
    encoding_format: 'float',
  });

  return response.data.map((item) => item.embedding);
}

/**
 * Process and upsert document chunks into Supabase
 */
export async function processAndUpsertDocument(
  text: string,
  metadata: {
    source_id?: string;
    title?: string;
    section?: string;
  }
): Promise<{ success: boolean; chunks: number; error?: string }> {
  try {
    // Generate source_id if not provided
    const sourceId = metadata.source_id || uuidv4();

    // Step 1: Chunk the text
    const chunks = await chunkText(text);

    if (chunks.length === 0) {
      return { success: false, chunks: 0, error: 'No chunks generated' };
    }

    // Step 2: Generate embeddings for all chunks
    const embeddings = await generateEmbeddings(chunks);

    // Step 3: Prepare documents for insertion
    const documents = chunks.map((chunk, index) => ({
      id: uuidv4(),
      content: chunk,
      embedding: embeddings[index],
      metadata: {
        source_id: sourceId,
        title: metadata.title || 'Untitled',
        section: metadata.section || 'main',
        position: index,
        chunk_index: index,
        timestamp: new Date().toISOString(),
      },
    }));

    // Step 4: Insert into Supabase using REST API with vector casting
    // Supabase-js doesn't properly handle pgvector types, so we use fetch
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    
    for (const doc of documents) {
      const response = await fetch(`${supabaseUrl}/rest/v1/documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Prefer': 'return=minimal',
        },
        body: JSON.stringify({
          id: doc.id,
          content: doc.content,
          embedding: `[${doc.embedding.join(',')}]`,
          metadata: doc.metadata,
        }),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Insert error:', errorText);
        return { success: false, chunks: 0, error: `Failed to insert document: ${errorText}` };
      }
    }

    return { success: true, chunks: chunks.length };
  } catch (error: any) {
    console.error('Error processing document:', error);
    return { success: false, chunks: 0, error: error.message };
  }
}

/**
 * Delete all documents with a specific source_id
 */
export async function deleteDocumentsBySourceId(sourceId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('documents')
      .delete()
      .eq('metadata->>source_id', sourceId);

    if (error) {
      console.error('Error deleting documents:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting documents:', error);
    return false;
  }
}
