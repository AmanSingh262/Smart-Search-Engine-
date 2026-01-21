require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkDatabase() {
  console.log('\n=== CHECKING DATABASE SCHEMA ===\n');
  
  // Check if vector extension is enabled
  const { data: extensions, error: extError } = await supabase
    .rpc('pg_available_extensions')
    .then(() => ({ data: 'Cannot check extensions via RPC', error: null }))
    .catch(e => ({ data: null, error: e }));
  
  console.log('Extensions check:', extensions || 'N/A');
  
  // Check if match_documents function exists by trying to call it
  console.log('\n=== TESTING match_documents FUNCTION ===\n');
  
  const testEmbedding = new Array(1536).fill(0);
  
  const { data, error } = await supabase.rpc('match_documents', {
    query_embedding: testEmbedding,
    match_threshold: -1,
    match_count: 1,
  });
  
  if (error) {
    console.error('❌ Function error:', error);
    console.log('\n🔧 SOLUTION: Run the SQL schema in Supabase SQL Editor');
    console.log('Go to: https://app.supabase.com/project/qgfndayulgonfbsvpbpo/sql');
    console.log('Run the SQL from: supabase/schema.sql');
  } else {
    console.log('✅ Function exists and is callable');
    console.log('   Results:', data.length, 'documents');
  }
  
  // Check table structure
  console.log('\n=== CHECKING TABLE STRUCTURE ===\n');
  
  const { data: columns, error: colError } = await supabase
    .from('documents')
    .select('*')
    .limit(0);
  
  if (colError) {
    console.error('❌ Table error:', colError);
  } else {
    console.log('✅ documents table exists');
  }
}

checkDatabase().catch(console.error);
