require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function deepDiagnose() {
  console.log('\n════════════════════════════════════════');
  console.log('   DEEP DATABASE DIAGNOSTIC');
  console.log('════════════════════════════════════════\n');
  
  // 1. Get raw data
  const { data: docs, error } = await supabase
    .from('documents')
    .select('*');
  
  if (error) {
    console.error('❌ Error fetching documents:', error);
    return;
  }
  
  console.log(`📊 Total documents: ${docs?.length || 0}\n`);
  
  if (docs && docs.length > 0) {
    const doc = docs[0];
    console.log('📄 First Document Analysis:');
    console.log('─────────────────────────────────────');
    console.log('ID:', doc.id);
    console.log('Content (first 80 chars):', doc.content.substring(0, 80));
    console.log('\n🔬 Embedding Analysis:');
    console.log('  Type:', typeof doc.embedding);
    console.log('  Is Array:', Array.isArray(doc.embedding));
    console.log('  Is String:', typeof doc.embedding === 'string');
    
    if (typeof doc.embedding === 'string') {
      console.log('  String Length:', doc.embedding.length);
      console.log('  First 100 chars:', doc.embedding.substring(0, 100));
      console.log('  Starts with [:', doc.embedding.startsWith('['));
      
      // Try to parse it
      try {
        const parsed = JSON.parse(doc.embedding);
        console.log('  ✅ Can parse as JSON');
        console.log('  Parsed is Array:', Array.isArray(parsed));
        console.log('  Parsed length:', Array.isArray(parsed) ? parsed.length : 'N/A');
      } catch (e) {
        console.log('  ❌ Cannot parse as JSON:', e.message);
      }
    } else if (Array.isArray(doc.embedding)) {
      console.log('  ✅ Is proper array');
      console.log('  Length:', doc.embedding.length);
      console.log('  First 5 values:', doc.embedding.slice(0, 5));
    } else {
      console.log('  ❓ Unknown format');
    }
    
    console.log('\n📋 Metadata:', JSON.stringify(doc.metadata, null, 2));
  }
  
  // 2. Try direct SQL query
  console.log('\n\n════════════════════════════════════════');
  console.log('   TESTING DIRECT SQL ACCESS');
  console.log('════════════════════════════════════════\n');
  
  try {
    // Test with a simple query that doesn't use the function
    const { data: rawData, error: rawError } = await supabase
      .from('documents')
      .select('id, content')
      .limit(1);
    
    if (rawError) {
      console.error('❌ Raw query error:', rawError);
    } else {
      console.log('✅ Can query documents table directly');
      console.log('   Retrieved:', rawData?.length || 0, 'documents');
    }
  } catch (e) {
    console.error('❌ Exception:', e.message);
  }
  
  // 3. Test RPC with dummy data
  console.log('\n\n════════════════════════════════════════');
  console.log('   TESTING RPC FUNCTION');
  console.log('════════════════════════════════════════\n');
  
  const dummyEmbedding = new Array(1536).fill(0.001);
  
  console.log('Test embedding format:');
  console.log('  Type:', typeof dummyEmbedding);
  console.log('  Is Array:', Array.isArray(dummyEmbedding));
  console.log('  Length:', dummyEmbedding.length);
  
  const { data: rpcData, error: rpcError } = await supabase.rpc('match_documents', {
    query_embedding: dummyEmbedding,
    match_threshold: -1,
    match_count: 10,
  });
  
  if (rpcError) {
    console.error('❌ RPC Error:', rpcError);
  } else {
    console.log('✅ RPC function callable');
    console.log('   Results:', rpcData?.length || 0, 'documents');
    if (rpcData && rpcData.length > 0) {
      console.log('   First result similarity:', rpcData[0].similarity);
    }
  }
  
  console.log('\n\n════════════════════════════════════════');
  console.log('   DIAGNOSIS COMPLETE');
  console.log('════════════════════════════════════════\n');
}

deepDiagnose().catch(console.error);
