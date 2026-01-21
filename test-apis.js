// Diagnostic script to test API connections
// Run with: node test-apis.js

async function testAPIs() {
  console.log('🔍 Testing API Configurations...\n');

  // Test environment variables
  console.log('1. Checking Environment Variables:');
  console.log('   NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✓ Set' : '✗ Missing');
  console.log('   SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✓ Set' : '✗ Missing');
  console.log('   OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✓ Set' : '✗ Missing');
  console.log('   COHERE_API_KEY:', process.env.COHERE_API_KEY ? '✓ Set' : '✗ Missing');
  console.log('   GOOGLE_API_KEY:', process.env.GOOGLE_API_KEY ? '✓ Set' : '✗ Missing');
  console.log('');

  // Test OpenAI
  if (process.env.OPENAI_API_KEY) {
    console.log('2. Testing OpenAI API...');
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
        }
      });
      if (response.ok) {
        console.log('   ✓ OpenAI API is working!');
      } else {
        console.log('   ✗ OpenAI API failed:', response.status, response.statusText);
      }
    } catch (error) {
      console.log('   ✗ OpenAI API error:', error.message);
    }
    console.log('');
  }

  // Test Google AI
  if (process.env.GOOGLE_API_KEY) {
    console.log('3. Testing Google AI API...');
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_API_KEY}`
      );
      if (response.ok) {
        console.log('   ✓ Google AI API is working!');
      } else {
        console.log('   ✗ Google AI API failed:', response.status, response.statusText);
      }
    } catch (error) {
      console.log('   ✗ Google AI API error:', error.message);
    }
    console.log('');
  }

  // Test Supabase
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.log('4. Testing Supabase connection...');
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/`,
        {
          headers: {
            'apikey': process.env.SUPABASE_SERVICE_ROLE_KEY,
            'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`
          }
        }
      );
      if (response.ok || response.status === 404) {
        console.log('   ✓ Supabase connection is working!');
      } else {
        console.log('   ✗ Supabase connection failed:', response.status, response.statusText);
      }
    } catch (error) {
      console.log('   ✗ Supabase error:', error.message);
    }
    console.log('');
  }

  console.log('✅ Diagnostic complete!');
}

// Load .env.local file
require('dotenv').config({ path: '.env.local' });

testAPIs();
