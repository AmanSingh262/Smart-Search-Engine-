require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function diagnose() {
  console.log('\n🔍 CHECKING DATABASE...\n');
  
  // Check document count
  const { data: docs, error, count } = await supabase
    .from('documents')
    .select('*', { count: 'exact' });
  
  if (error) {
    console.error('❌ Error:', error);
    return;
  }
  
  console.log(`Total documents: ${count}`);
  
  if (docs && docs.length > 0) {
    docs.forEach((doc, i) => {
      console.log(`\nDoc ${i + 1}:`);
      console.log(`  Content: ${doc.content.substring(0, 80)}...`);
      console.log(`  Has embedding: ${!!doc.embedding}`);
      console.log(`  Embedding type: ${typeof doc.embedding}`);
      console.log(`  Embedding length: ${Array.isArray(doc.embedding) ? doc.embedding.length : 'N/A'}`);
    });
  }
  
  // Test with threshold -1 (should return everything)
  console.log('\n\n🔍 TESTING SIMILARITY SEARCH (threshold = -1)...\n');
  
  const testEmbedding = new Array(1536).fill(0.001);
  
  const { data: results, error: searchError } = await supabase.rpc('match_documents', {
    query_embedding: testEmbedding,
    match_threshold: -1,
    match_count: 10,
  });
  
  if (searchError) {
    console.error('❌ Search error:', searchError);
  } else {
    console.log(`✅ Found ${results.length} documents with threshold -1`);
    results.forEach((r, i) => {
      console.log(`  ${i + 1}. Similarity: ${r.similarity} | ${r.content.substring(0, 50)}...`);
    });
  }
}

diagnose().catch(console.error);
