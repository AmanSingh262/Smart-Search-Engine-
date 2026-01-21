# Quick Start Guide

Get your Mini RAG Application running in under 10 minutes!

## Step 1: Install Dependencies (2 minutes)

```bash
cd "RAG Model"
npm install
```

This will install all required packages including Next.js, React, OpenAI SDK, Cohere, and more.

## Step 2: Set Up Supabase (3 minutes)

1. **Create Account**: Go to [supabase.com](https://supabase.com) and sign up (free)
2. **Create Project**: Click "New Project" and choose a name
3. **Run Schema**: 
   - Go to SQL Editor in your Supabase dashboard
   - Copy the contents of `supabase/schema.sql`
   - Paste and run it
4. **Get Credentials**:
   - Go to Settings → API
   - Copy your `Project URL` and `service_role` key

## Step 3: Get API Keys (3 minutes)

### OpenAI (Embeddings)
1. Visit [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)

### Cohere (Reranking)
1. Visit [dashboard.cohere.com/api-keys](https://dashboard.cohere.com/api-keys)
2. Sign up with GitHub (free)
3. Copy the default API key or create a new one

### Google AI (LLM)
1. Visit [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key

## Step 4: Configure Environment (1 minute)

1. Copy the example env file:
   ```bash
   copy .env.example .env.local
   ```

2. Open `.env.local` and fill in your keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
   OPENAI_API_KEY=sk-...
   COHERE_API_KEY=...
   GOOGLE_API_KEY=...
   ```

## Step 5: Run the App (1 minute)

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Step 6: Test It Out!

1. **Upload a Document**:
   - Copy this sample text:
     ```
     Artificial Intelligence (AI) is transforming industries worldwide. 
     Machine Learning, a subset of AI, enables computers to learn from data. 
     Deep Learning uses neural networks to process complex patterns.
     ```
   - Paste it into the upload area
   - Add title: "AI Overview"
   - Click "Upload Document"
   - Wait for confirmation

2. **Ask a Question**:
   - Type: "What is Machine Learning?"
   - Click "Get Answer"
   - See the AI-powered answer with citations [1], [2]
   - Check the sources below the answer
   - View metrics (timing, tokens, cost)

## Success Checklist

- ✅ Page loads without errors
- ✅ Can upload document successfully
- ✅ Can query and get answer with citations
- ✅ Sources are displayed below answer
- ✅ Metrics show timing and cost

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `.env.local` exists and has correct values
- Restart dev server: `Ctrl+C` then `npm run dev`

### "Failed to process document"
- Verify OpenAI API key is valid
- Check API key has credits available
- Look at terminal for detailed error

### "Error reranking documents"
- Verify Cohere API key is correct
- System will fallback to similarity-only ranking
- Answer will still be generated

### Page won't load
- Check Node version: `node -v` (should be 18+)
- Clear `.next` folder: `rmdir /s .next` then restart
- Check terminal for build errors

## Next Steps

1. **Deploy to Production**: See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
2. **Customize Chunking**: Edit `lib/embeddings.ts` (CHUNK_SIZE, CHUNK_OVERLAP)
3. **Change LLM**: Uncomment OpenAI code in `lib/llm.ts`
4. **Add Authentication**: Integrate NextAuth.js or Clerk
5. **Run Evaluation**: Follow [evaluation/test-dataset.md](evaluation/test-dataset.md)

## Support

- **Issues**: Open a GitHub issue
- **Docs**: Check [README.md](README.md) and [docs/](docs/)
- **API Reference**: See [docs/API.md](docs/API.md)

## Cost Estimates (Free Tier)

With the free tiers, you can:
- Upload ~1000 documents
- Run ~10,000 queries per month
- Store ~500 MB of data

Typical costs after free tier:
- $0.0001 per query (very rough estimate)
- $0.001 per document upload

Happy building! 🚀
