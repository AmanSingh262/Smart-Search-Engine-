# Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Issue: `npm install` fails
**Symptoms:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
1. Update npm: `npm install -g npm@latest`
2. Clear cache: `npm cache clean --force`
3. Delete node_modules and try again:
   ```bash
   rmdir /s node_modules
   del package-lock.json
   npm install
   ```
4. Use legacy peer deps: `npm install --legacy-peer-deps`

#### Issue: Node version mismatch
**Symptoms:**
```
error: The engine "node" is incompatible
```

**Solution:**
- Install Node 18+: Download from [nodejs.org](https://nodejs.org)
- Check version: `node -v`

---

### Environment Variable Issues

#### Issue: "Missing Supabase environment variables"
**Symptoms:**
- Error on page load or API call
- Console shows missing env vars

**Solutions:**
1. Verify `.env.local` exists in root directory
2. Check file has all required variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   SUPABASE_SERVICE_ROLE_KEY=...
   OPENAI_API_KEY=...
   COHERE_API_KEY=...
   GOOGLE_API_KEY=...
   ```
3. Restart dev server after adding vars
4. Ensure no extra spaces or quotes around values

#### Issue: Environment variables not loading
**Solution:**
- Rename `.env` to `.env.local` (Next.js convention)
- Restart dev server completely (Ctrl+C, then `npm run dev`)
- Check for typos in variable names

---

### Supabase Issues

#### Issue: "Failed to connect to Supabase"
**Solutions:**
1. Verify project URL is correct (should end in .supabase.co)
2. Check using service_role key, not anon key
3. Verify project is active (not paused)
4. Check network/firewall settings

#### Issue: "match_documents function not found"
**Solution:**
- Run the schema.sql file in Supabase SQL Editor
- Go to: Dashboard → SQL Editor → New Query
- Copy entire contents of `supabase/schema.sql`
- Click "Run" button
- Verify no errors

#### Issue: "extension vector not found"
**Solution:**
- Enable pgvector extension manually:
  ```sql
  CREATE EXTENSION IF NOT EXISTS vector;
  ```
- May need to wait a few minutes for extension to activate

---

### API Key Issues

#### Issue: OpenAI API returns 401 Unauthorized
**Solutions:**
1. Verify API key is correct (starts with `sk-`)
2. Check key is active at [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
3. Ensure account has credits
4. Create new key if needed

#### Issue: Cohere API errors
**Solutions:**
1. Verify key from [dashboard.cohere.com](https://dashboard.cohere.com)
2. Check free tier limits not exceeded
3. Trial key may have limited usage

#### Issue: Google AI API fails
**Solutions:**
1. Enable Gemini API at [makersuite.google.com](https://makersuite.google.com)
2. Verify API key is correct
3. Check regional availability
4. Try alternative: Uncomment OpenAI GPT code in `lib/llm.ts`

---

### Runtime Errors

#### Issue: "Failed to process document"
**Common Causes:**
1. **OpenAI API error**: Check API key and credits
2. **Text too short**: Must be ≥10 characters
3. **Supabase insert error**: Check schema is deployed
4. **Rate limit**: Wait and retry

**Debug Steps:**
1. Check terminal for detailed error
2. Try with simple text first
3. Verify each API individually

#### Issue: "Error reranking documents"
**Note:** This is non-fatal; system falls back to similarity search

**Solutions:**
1. Check Cohere API key
2. Verify free tier limits
3. System continues without reranking

#### Issue: Query returns empty results
**Causes:**
1. No documents uploaded yet
2. Query not relevant to uploaded content
3. Similarity threshold too high

**Solutions:**
1. Upload test document first
2. Try broader query
3. Lower threshold in `lib/retrieval.ts` (line: SIMILARITY_THRESHOLD)

---

### UI Issues

#### Issue: Page won't load / blank screen
**Solutions:**
1. Check browser console (F12)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try incognito/private mode
4. Check terminal for build errors

#### Issue: Upload button disabled
**Causes:**
- Text area is empty
- Less than 10 characters

**Solution:**
- Type or paste at least 10 characters

#### Issue: Query button disabled
**Causes:**
- No documents uploaded
- Query is empty

**Solution:**
- Upload a document first
- Enter query text

#### Issue: Styling looks broken
**Solutions:**
1. Ensure Tailwind is working: Check for `.next` folder
2. Rebuild: 
   ```bash
   rmdir /s .next
   npm run dev
   ```
3. Check `tailwind.config.ts` and `postcss.config.js` exist

---

### Build/Deploy Issues

#### Issue: `npm run build` fails
**Solutions:**
1. Fix TypeScript errors first
2. Check all imports are correct
3. Verify all dependencies installed
4. Try:
   ```bash
   npm run build 2>&1 | more
   ```
   to see full error

#### Issue: Vercel deployment fails
**Common Causes:**
1. Environment variables not set in Vercel
2. Build errors not caught locally
3. Node version mismatch

**Solutions:**
1. Add all env vars in Vercel dashboard
2. Test build locally first: `npm run build`
3. Set Node version in `package.json`:
   ```json
   "engines": {
     "node": ">=18.0.0"
   }
   ```

---

### Performance Issues

#### Issue: Slow query responses (>5 seconds)
**Causes:**
1. Large number of documents
2. API rate limiting
3. Network latency

**Solutions:**
1. Reduce TOP_K_RETRIEVAL in `lib/retrieval.ts`
2. Add caching layer (future enhancement)
3. Upgrade to paid API tiers

#### Issue: Upload takes too long
**Solutions:**
1. Check document size (very large files slow down)
2. Increase CHUNK_SIZE to reduce chunk count
3. Monitor OpenAI API latency

---

### Database Issues

#### Issue: Too many documents in database
**Solution:**
Delete all documents:
```sql
DELETE FROM documents;
```

Or delete by source_id:
```sql
DELETE FROM documents 
WHERE metadata->>'source_id' = 'your-source-id';
```

#### Issue: Similarity search returns nothing
**Check:**
1. Documents actually stored:
   ```sql
   SELECT COUNT(*) FROM documents;
   ```
2. Embeddings not null:
   ```sql
   SELECT COUNT(*) FROM documents WHERE embedding IS NULL;
   ```
3. Index exists:
   ```sql
   SELECT * FROM pg_indexes WHERE tablename = 'documents';
   ```

---

### TypeScript Issues

#### Issue: Type errors in editor
**Solutions:**
1. Restart TypeScript server in VSCode (Ctrl+Shift+P → "TypeScript: Restart TS Server")
2. Install types: `npm install --save-dev @types/uuid`
3. Check `tsconfig.json` is correct

#### Issue: Import errors
**Common mistake:**
```typescript
// Wrong
import { supabase } from 'lib/supabase'

// Correct
import { supabase } from '@/lib/supabase'
```

---

### Development Workflow Issues

#### Issue: Hot reload not working
**Solutions:**
1. Restart dev server
2. Clear `.next` folder
3. Check file watcher limits (Linux/Mac):
   ```bash
   echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
   sudo sysctl -p
   ```

#### Issue: Changes not reflecting
**Solutions:**
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Check file is saved
4. Restart dev server

---

## Debug Checklist

When something doesn't work:

1. **Check Console**
   - Browser console (F12) for frontend errors
   - Terminal for backend errors

2. **Verify Environment**
   - `.env.local` exists
   - All keys present and valid
   - Dev server restarted after changes

3. **Check Supabase**
   - Schema deployed
   - pgvector enabled
   - Can connect (test in Supabase dashboard)

4. **Test APIs Individually**
   - OpenAI: `curl https://api.openai.com/v1/models -H "Authorization: Bearer $OPENAI_API_KEY"`
   - Cohere: Check dashboard
   - Google: Test in MakerSuite

5. **Verify Code**
   - No TypeScript errors
   - Imports correct
   - Functions exported properly

6. **Check Network**
   - Internet connected
   - No firewall blocking APIs
   - VPN not interfering

---

## Getting Help

### Debug Output to Share

When asking for help, provide:

1. **Error Message** (exact text from console/terminal)
2. **Environment**:
   ```bash
   node -v
   npm -v
   # OS version
   ```
3. **Steps to Reproduce**
4. **What You've Tried**

### Useful Commands

```bash
# Check build for errors
npm run build

# Clear everything and rebuild
rmdir /s .next
rmdir /s node_modules
del package-lock.json
npm install
npm run dev

# Check TypeScript errors
npx tsc --noEmit

# Test API endpoint
curl -X POST http://localhost:3000/api/upload -H "Content-Type: application/json" -d "{\"text\":\"test\"}"
```

### Log Files

Check these locations:
- Browser Console: F12 → Console tab
- Terminal: Where you ran `npm run dev`
- Vercel Logs: Dashboard → Deployment → Logs
- Supabase Logs: Dashboard → Logs

---

## Emergency Fixes

### Nuclear Option (Reset Everything)

```bash
# Stop dev server (Ctrl+C)

# Remove all build artifacts
rmdir /s .next
rmdir /s node_modules
del package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install

# Rebuild
npm run dev
```

### Can't Fix It? Alternative Approach

If one component breaks:
- **Reranker failing?** System works without it (fallback implemented)
- **Gemini not working?** Uncomment OpenAI code in `lib/llm.ts`
- **File upload not working?** Use paste text instead

---

## Prevention Tips

1. **Commit Often**: Save working states
2. **Test Incrementally**: Don't add too much at once
3. **Check Logs**: Catch issues early
4. **Monitor Costs**: Set API spending limits
5. **Backup Env Vars**: Keep `.env.local` copy safe
6. **Document Changes**: Know what you modified

---

**Still Stuck?**
- Review [README.md](README.md) setup instructions
- Check [docs/API.md](docs/API.md) for endpoint details
- See [TESTING.md](TESTING.md) for test cases
- Open a GitHub issue with debug info
