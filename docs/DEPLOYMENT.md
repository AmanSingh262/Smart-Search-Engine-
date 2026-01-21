# Deployment Guide

## Deploying to Vercel

### Prerequisites
- Vercel account (free tier available at [vercel.com](https://vercel.com))
- GitHub repository with your code

### Steps

1. **Push Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mini RAG Application"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import Project to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   In the Vercel dashboard, add these environment variables:
   
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
   OPENAI_API_KEY=<your-openai-key>
   COHERE_API_KEY=<your-cohere-key>
   GOOGLE_API_KEY=<your-google-key>
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Get your live URL: `https://your-app.vercel.app`

### Post-Deployment Checklist

- [ ] Visit the URL and verify it loads without errors
- [ ] Open browser console (F12) and check for errors
- [ ] Upload a test document
- [ ] Run a test query
- [ ] Verify citations appear correctly
- [ ] Check metrics are displayed

---

## Alternative: Deploy to Netlify

1. **Build Command:** `npm run build`
2. **Publish Directory:** `.next`
3. Add environment variables in Netlify dashboard

---

## Alternative: Deploy to Railway

1. Create new project from GitHub repo
2. Add environment variables
3. Railway auto-detects Next.js and deploys

---

## Alternative: Deploy to Render

1. Create new Web Service
2. Set build command: `npm install && npm run build`
3. Set start command: `npm start`
4. Add environment variables

---

## Troubleshooting

### Build Fails
- Check that all environment variables are set
- Verify Node version is 18+
- Check for TypeScript errors locally first

### Runtime Errors
- Check Vercel logs: `vercel logs <deployment-url>`
- Verify API keys are valid
- Check Supabase connection and schema

### CORS Issues
- Next.js API routes handle CORS automatically
- If issues persist, add CORS headers in route handlers

---

## Performance Optimization

1. **Enable Edge Runtime** (optional)
   ```typescript
   export const runtime = 'edge';
   ```

2. **Add Redis Caching** (future enhancement)
   - Cache frequent queries
   - Cache embeddings for common texts

3. **Use Vercel Analytics**
   - Add `@vercel/analytics` package
   - Track page views and performance
