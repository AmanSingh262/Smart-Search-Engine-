require('dotenv').config({ path: '.env.local' });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function debugRest() {
  console.log('🔍 Debugging with REST API...');
  
  // 1. Fetch all documents
  console.log('\n1. Fetching documents...');
  const response = await fetch(`${SUPABASE_URL}/rest/v1/documents?select=*`, {
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    }
  });
  
  const docs = await response.json();
  console.log(`Found ${docs.length} documents.`);
  
  if (docs.length > 0) {
    const doc = docs[0];
    console.log('First document ID:', doc.id);
    console.log('Embedding type:', typeof doc.embedding);
    console.log('Embedding preview:', doc.embedding.substring(0, 50));
    
    // Parse embedding to check sanity
    try {
      const vec = JSON.parse(doc.embedding);
      console.log('Vector length:', vec.length);
      console.log('First 5 values:', vec.slice(0, 5));
      
      // 2. Try to match using this EXACT vector (should have similarity 1.0)
      console.log('\n2. Testing match search with exact document vector...');
      
      const matchRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/match_documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`
        },
        body: JSON.stringify({
          query_embedding: doc.embedding, // Pass string format "[...]"
          match_threshold: 0.01,
          match_count: 5
        })
      });
      
      const matches = await matchRes.json();
      console.log('Match response status:', matchRes.status);
      if (!matchRes.ok) {
        console.log('Error:', matches);
      } else {
        console.log(`Found ${matches.length} matches.`);
        matches.forEach(m => console.log(`  Similarity: ${m.similarity}`));
      }
      
    } catch (e) {
      console.log('Error parsing embedding:', e);
    }
  } else {
    console.log('❌ No documents in DB. Upload failed silently?');
  }
}

debugRest();
