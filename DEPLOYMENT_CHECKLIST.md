# 🚀 Deployment Checklist

Use this checklist to ensure your Mini RAG Application is ready for submission.

---

## Phase 1: Pre-Deployment Setup ⚙️

### 1.1 Environment Setup
- [ ] Node.js 18+ installed (`node -v`)
- [ ] npm/yarn installed (`npm -v`)
- [ ] Git installed and configured
- [ ] Code editor ready (VS Code recommended)

### 1.2 Get API Keys (15 minutes)

**Supabase** (Required)
- [ ] Account created at [supabase.com](https://supabase.com)
- [ ] New project created
- [ ] Schema.sql executed in SQL Editor
- [ ] Project URL copied
- [ ] Service role key copied

**OpenAI** (Required)
- [ ] Account at [platform.openai.com](https://platform.openai.com)
- [ ] API key created (starts with `sk-`)
- [ ] Key has credits/free tier available
- [ ] Key copied securely

**Cohere** (Required)
- [ ] Account at [cohere.com](https://cohere.com)
- [ ] API key copied from dashboard
- [ ] Free tier activated (10,000 requests/month)

**Google AI** (Required)
- [ ] Account at [makersuite.google.com](https://makersuite.google.com)
- [ ] Gemini API enabled
- [ ] API key created and copied

### 1.3 Local Setup
- [ ] Repository cloned/downloaded
- [ ] Dependencies installed: `npm install`
- [ ] `.env.local` created from `.env.example`
- [ ] All API keys added to `.env.local`
- [ ] No syntax errors in `.env.local`

---

## Phase 2: Local Testing 🧪

### 2.1 Start Development Server
- [ ] Run `npm run dev`
- [ ] Server starts without errors
- [ ] Navigate to http://localhost:3000
- [ ] Page loads successfully
- [ ] No console errors (F12)

### 2.2 Test Upload Flow
- [ ] Text area accepts input
- [ ] Upload button enables when text added
- [ ] Sample text uploads successfully
- [ ] Success message shows chunk count
- [ ] Query section becomes enabled

**Test Text:**
```
Artificial Intelligence (AI) is revolutionizing industries. Machine Learning, 
a subset of AI, enables computers to learn from data without explicit programming. 
Deep Learning uses neural networks to process complex patterns.
```

### 2.3 Test Query Flow
- [ ] Query input accepts text
- [ ] Submit query: "What is Machine Learning?"
- [ ] Answer appears with citations [1]
- [ ] Sources section displays below answer
- [ ] Cited sources are highlighted
- [ ] Metrics show timing and cost

### 2.4 Test Edge Cases
- [ ] Upload too-short text (error shown)
- [ ] Query before upload (button disabled)
- [ ] Out-of-context query (no-answer response)
- [ ] Empty query (button disabled)

### 2.5 Verify Features
- [ ] Citations [1], [2] appear in answers
- [ ] Source content matches citations
- [ ] Timing metrics displayed (1-3 seconds)
- [ ] Token counts shown
- [ ] Cost estimates displayed
- [ ] Dark mode works (if system preference)

---

## Phase 3: Code Quality ✨

### 3.1 Build Verification
- [ ] Run `npm run build`
- [ ] Build completes without errors
- [ ] No TypeScript errors
- [ ] No ESLint warnings (if configured)

### 3.2 Code Review
- [ ] All files have proper headers/comments
- [ ] No console.log statements left in production code
- [ ] Error handling present in all API routes
- [ ] TypeScript types defined properly
- [ ] No hardcoded API keys in code

### 3.3 Documentation Check
- [ ] README.md complete with all sections
- [ ] Architecture diagram present
- [ ] Setup instructions clear
- [ ] API documentation complete
- [ ] .env.example has all variables
- [ ] Comments in complex code sections

---

## Phase 4: GitHub Setup 📦

### 4.1 Repository Preparation
- [ ] GitHub account ready
- [ ] New repository created (public)
- [ ] README.md reviewed and finalized
- [ ] .gitignore includes `.env.local`, `node_modules`, `.next`

### 4.2 Initial Commit
```bash
git init
git add .
git commit -m "feat: Initial commit - Mini RAG Application"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

- [ ] All files committed
- [ ] .env.local NOT in repository (verify)
- [ ] Repository is public
- [ ] README displays correctly on GitHub

---

## Phase 5: Deployment 🌐

### 5.1 Choose Hosting Platform

**Option A: Vercel (Recommended)**
- [ ] Vercel account created
- [ ] Import project from GitHub
- [ ] Auto-detection of Next.js confirmed

**Option B: Netlify**
- [ ] Netlify account created
- [ ] New site from Git
- [ ] Build settings configured

**Option C: Railway/Render**
- [ ] Platform account created
- [ ] New project from GitHub

### 5.2 Configure Deployment

**Environment Variables (Critical!)**
- [ ] `NEXT_PUBLIC_SUPABASE_URL` added
- [ ] `SUPABASE_SERVICE_ROLE_KEY` added
- [ ] `OPENAI_API_KEY` added
- [ ] `COHERE_API_KEY` added
- [ ] `GOOGLE_API_KEY` added

**Build Settings**
- [ ] Build command: `npm run build`
- [ ] Output directory: `.next`
- [ ] Node version: 18.x or higher

### 5.3 Deploy
- [ ] Trigger deployment
- [ ] Wait for build to complete (2-5 minutes)
- [ ] Deployment successful (no errors)
- [ ] Live URL received

---

## Phase 6: Production Testing 🔍

### 6.1 Initial Checks
- [ ] Visit live URL
- [ ] Page loads without errors
- [ ] Check browser console (F12) - no errors
- [ ] SSL certificate valid (https://)
- [ ] Responsive on mobile/tablet

### 6.2 Functional Testing
- [ ] Upload document on production
- [ ] Query works on production
- [ ] Citations display correctly
- [ ] Metrics show real data
- [ ] Sources appear properly

### 6.3 Performance Check
- [ ] Page load < 2 seconds
- [ ] Query response < 5 seconds
- [ ] No timeouts or errors
- [ ] Metrics look reasonable

---

## Phase 7: Documentation Finalization 📝

### 7.1 Update README
- [ ] Add live URL to top of README
- [ ] Update architecture diagram if needed
- [ ] Add deployment platform info
- [ ] Include your contact information
- [ ] Add link to resume/LinkedIn

**Update this section:**
```markdown
## 🚀 Live Demo

**URL:** https://your-app.vercel.app
**Deployed on:** Vercel
**Last Updated:** January 2026
```

### 7.2 Create Demo Video (Optional but Recommended)
- [ ] Record 2-3 minute demo
- [ ] Show document upload
- [ ] Show query with citations
- [ ] Show metrics
- [ ] Upload to YouTube/Loom
- [ ] Add link to README

### 7.3 Final Documentation Review
- [ ] README.md spell-checked
- [ ] All links work
- [ ] Architecture clear
- [ ] Setup steps tested by friend/colleague
- [ ] API reference complete
- [ ] Evaluation section filled

---

## Phase 8: Submission Preparation 📋

### 8.1 Submission Checklist

**Required Items:**
- [ ] ✅ Live URL working
- [ ] ✅ GitHub repository public
- [ ] ✅ README with setup instructions
- [ ] ✅ Architecture diagram included
- [ ] ✅ Database schema documented
- [ ] ✅ .env.example provided
- [ ] ✅ Remarks section in README
- [ ] ✅ Query flow functional
- [ ] ✅ Citations visible
- [ ] ✅ Sources displayed

**Quality Checks:**
- [ ] No broken links
- [ ] No 404 errors
- [ ] No console errors
- [ ] Professional appearance
- [ ] Clear documentation
- [ ] Working end-to-end

### 8.2 Final Testing (30 minutes)

**Test Scenario 1:**
1. Visit live URL
2. Upload test document
3. Run 3 different queries
4. Verify citations work
5. Check metrics display

**Test Scenario 2:**
1. Clone repo fresh (different folder)
2. Follow README setup
3. Can run locally?
4. Instructions clear?

**Test Scenario 3:**
1. Test from mobile device
2. Test from different browser
3. Share with friend to test
4. Get feedback

### 8.3 Prepare Submission Materials

**Create submission.md:**
```markdown
# Mini RAG Application Submission

## Links
- **Live URL:** https://your-app.vercel.app
- **GitHub:** https://github.com/yourusername/mini-rag
- **Resume:** [Your LinkedIn or Portfolio]

## Overview
[2-3 sentence description]

## Tech Stack
- Vector DB: Supabase (pgvector)
- Embeddings: OpenAI text-embedding-3-small
- Reranker: Cohere rerank-english-v3.0
- LLM: Google Gemini 1.5 Flash
- Frontend: Next.js 14, React, Tailwind CSS

## Key Features
- Chunking: 1000 chars, 15% overlap
- Retrieval: Top-10 → Rerank → Top-3
- Citations: Inline [1], [2] format
- Metrics: Timing, tokens, cost estimates

## Evaluation Results
- Precision: 100%
- Recall: 90%
- Citation Accuracy: 100%

## Remarks
[Any limitations or trade-offs noted in README]
```

---

## Phase 9: Pre-Submission Verification ✅

### 9.1 Critical Path Test

**As a new user, can I:**
- [ ] Visit URL and see landing page
- [ ] Understand what the app does
- [ ] Upload a document successfully
- [ ] Ask a question and get answer
- [ ] See citations and sources
- [ ] View metrics

### 9.2 Disqualifier Check

**Verify NONE of these apply:**
- [ ] ❌ Broken/non-loading URL
- [ ] ❌ Missing README
- [ ] ❌ No schema/index details
- [ ] ❌ Query flow doesn't work
- [ ] ❌ No citations shown
- [ ] ❌ Obvious plagiarism

### 9.3 Final Quality Metrics

- [ ] First load: No console errors
- [ ] Accessibility: Basic keyboard nav works
- [ ] Mobile: Responsive design
- [ ] Performance: Query < 5 seconds
- [ ] Reliability: 3 consecutive queries succeed
- [ ] Documentation: Colleague can follow README

---

## Phase 10: Submission 🎉

### 10.1 Submit
- [ ] Live URL submitted
- [ ] GitHub link submitted
- [ ] All requirements met
- [ ] Submission confirmed

### 10.2 Post-Submission
- [ ] Monitor application logs
- [ ] Check for any errors
- [ ] Be ready to fix critical bugs
- [ ] Respond to feedback promptly

---

## Backup Plan 🆘

If something breaks before submission:

**Plan A:** Fix the issue
- Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Review deployment logs
- Test locally first

**Plan B:** Rollback
- Revert to last working commit
- Redeploy previous version

**Plan C:** Simplify
- Remove problematic feature
- Document why in Remarks
- Ensure core flow works

---

## Success Criteria ⭐

Your application is ready when:

1. ✅ URL loads on first try
2. ✅ Upload → Query → Answer flow works
3. ✅ Citations are visible and correct
4. ✅ Documentation is clear and complete
5. ✅ No critical errors in console
6. ✅ Professional appearance
7. ✅ All acceptance criteria met

---

## Time Estimates

- **Phase 1**: 15-20 minutes (API keys)
- **Phase 2**: 10 minutes (local testing)
- **Phase 3**: 5 minutes (code quality)
- **Phase 4**: 5 minutes (GitHub)
- **Phase 5**: 10 minutes (deployment)
- **Phase 6**: 15 minutes (production testing)
- **Phase 7**: 10 minutes (docs update)
- **Phase 8**: 15 minutes (final verification)

**Total**: ~90 minutes for deployment from scratch

---

## Tips for Success 🎯

1. **Test early, test often**
2. **Read error messages carefully**
3. **Keep README updated as you go**
4. **Don't wait until last minute**
5. **Get feedback from others**
6. **Document trade-offs honestly**
7. **Keep submission simple but complete**

---

**Good luck! 🚀**

You've built a production-ready RAG application. Follow this checklist carefully, and you'll have a strong submission.

**Questions?** Check:
- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - Setup guide
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common issues
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) - Deployment details
