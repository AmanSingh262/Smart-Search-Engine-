/**
 * Diagnostic script to check database contents and similarity scores
 */

import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function diagnose() {
  console.log('\n🔍 DIAGNOSING DATABASE CONTENTS...\n');

  // 1. Check total document count
  const { data: allDocs, error: countError, count } = await supabase
    .from('documents')
    .select('*', { count: 'exact' });

  if (countError) {
    console.error('❌ Error counting documents:', countError);
    return;
  }

  console.log(`📊 Total documents in database: ${count}`);

  if (allDocs && allDocs.length > 0) {
    console.log('\n📄 Document samples:');
    allDocs.forEach((doc, i) => {
      console.log(`\nDocument ${i + 1}:`);
      console.log(`  ID: ${doc.id}`);
      console.log(`  Content preview: ${doc.content.substring(0, 100)}...`);
      console.log(`  Has embedding: ${doc.embedding ? 'YES' : 'NO'}`);
      console.log(`  Embedding length: ${doc.embedding ? doc.embedding.length : 0}`);
      console.log(`  Metadata:`, doc.metadata);
    });
  }

  // 2. Test similarity search with a simple query
  console.log('\n\n🔍 TESTING SIMILARITY SEARCH...\n');
  
  const testQuery = "What is the main topic discussed?";
  console.log(`Query: "${testQuery}"`);

  // Generate embedding for test query
  const embeddingResponse = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: testQuery,
  });
  const queryEmbedding = embeddingResponse.data[0].embedding;
  console.log(`Query embedding dimension: ${queryEmbedding.length}`);

  // Try different thresholds
  const thresholds = [-1, 0, 0.1, 0.3, 0.5];
  
  for (const threshold of thresholds) {
    console.log(`\n--- Testing with threshold: ${threshold} ---`);
    
    const { data, error } = await supabase.rpc('match_documents', {
      query_embedding: queryEmbedding,
      match_threshold: threshold,
      match_count: 10,
    });

    if (error) {
      console.error(`❌ Error with threshold ${threshold}:`, error);
    } else {
      console.log(`✅ Results: ${data.length} documents`);
      if (data.length > 0) {
        data.forEach((doc, i) => {
          console.log(`  ${i + 1}. Similarity: ${doc.similarity.toFixed(4)} | ${doc.content.substring(0, 60)}...`);
        });
      }
    }
  }

  // 3. Check if function exists
  console.log('\n\n🔧 CHECKING DATABASE FUNCTION...\n');
  
  const { data: functions, error: funcError } = await supabase.rpc('match_documents', {
    query_embedding: new Array(1536).fill(0),
    match_threshold: -1,
    match_count: 1,
  });

  if (funcError) {
    console.error('❌ Function error:', funcError);
  } else {
    console.log('✅ match_documents function exists and is callable');
  }
}

diagnose().catch(console.error);
