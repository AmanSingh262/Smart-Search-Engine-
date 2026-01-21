const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: '.env.local' });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
  
  try {
    // There isn't a direct listModels method on the SDK instance easily accessible in all versions,
    // but let's try a direct fetch to the API to be sure, or just test gemini-pro.
    
    console.log('Testing gemini-pro...');
    const modelPro = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const resultPro = await modelPro.generateContent('Hello');
    console.log('✅ gemini-pro works:', resultPro.response.text());
    
    console.log('\nTesting gemini-1.5-flash...');
    const modelFlash = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const resultFlash = await modelFlash.generateContent('Hello');
    console.log('✅ gemini-1.5-flash works:', resultFlash.response.text());
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

listModels();
