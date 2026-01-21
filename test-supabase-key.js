require('dotenv').config({ path: '.env.local' });

console.log('\n=== Environment Variables Check ===\n');
console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log('SUPABASE_SERVICE_ROLE_KEY length:', process.env.SUPABASE_SERVICE_ROLE_KEY?.length);
console.log('SUPABASE_SERVICE_ROLE_KEY (first 50 chars):', process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 50));
console.log('SUPABASE_SERVICE_ROLE_KEY (last 20 chars):', process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(process.env.SUPABASE_SERVICE_ROLE_KEY.length - 20));

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testConnection() {
  console.log('\n=== Testing Supabase Connection ===\n');
  
  try {
    const { data, error, count } = await supabase
      .from('documents')
      .select('*', { count: 'exact' });
    
    if (error) {
      console.error('❌ Error:', error);
    } else {
      console.log(`✅ Successfully connected! Found ${count} documents`);
      if (data && data.length > 0) {
        console.log('\nFirst document preview:');
        console.log('  ID:', data[0].id);
        console.log('  Content:', data[0].content.substring(0, 100) + '...');
      }
    }
  } catch (err) {
    console.error('❌ Exception:', err);
  }
}

testConnection();
