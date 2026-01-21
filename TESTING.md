# Testing Guide

## Manual Testing Checklist

### 1. Setup Testing (Before anything else)

- [ ] Dependencies installed: `npm install`
- [ ] No installation errors
- [ ] `.env.local` exists with all keys
- [ ] Supabase schema deployed
- [ ] Can start dev server: `npm run dev`
- [ ] Page loads at http://localhost:3000

### 2. UI/Frontend Testing

#### Initial Load
- [ ] Page renders without console errors (F12)
- [ ] Title "Mini RAG Application" visible
- [ ] Both upload and query sections visible
- [ ] Query section is disabled (no documents yet)
- [ ] Dark mode works (if system is dark)

#### Upload Section
- [ ] Title input accepts text
- [ ] Text area accepts input
- [ ] Character count updates
- [ ] File upload button visible
- [ ] Upload button disabled when text is empty
- [ ] Upload button enabled when text is present

#### Query Section
- [ ] Query input disabled initially
- [ ] Warning message shows "upload document first"
- [ ] Example questions visible

### 3. Upload Functionality Testing

#### Test Case 1: Simple Upload
1. **Action**: Paste short text (50 chars) in upload area
2. **Action**: Click "Upload Document"
3. **Expected**: Success message with chunk count
4. **Expected**: Query section becomes enabled

**Sample Text:**
```
Artificial Intelligence helps automate complex tasks.
```

#### Test Case 2: Titled Upload
1. **Action**: Add title "AI Basics"
2. **Action**: Paste medium text (500 chars)
3. **Action**: Click upload
4. **Expected**: Success with ~1-2 chunks
5. **Expected**: Title preserved in sources later

#### Test Case 3: Large Document
1. **Action**: Paste 2000+ character text
2. **Action**: Upload
3. **Expected**: Multiple chunks created (3-5)
4. **Expected**: Upload completes in <5 seconds

#### Test Case 4: File Upload
1. **Action**: Create `test.txt` with content
2. **Action**: Click file upload
3. **Expected**: Text populates in textarea
4. **Expected**: Filename appears as title
5. **Action**: Click upload
6. **Expected**: Success

#### Test Case 5: Error Handling
1. **Action**: Paste only 5 characters
2. **Action**: Try to upload
3. **Expected**: Error: "Text is too short"
4. **Action**: Clear text, try to upload
5. **Expected**: Button disabled

### 4. Query Functionality Testing

#### Test Case 1: Basic Query
**Setup**: Upload AI test document (from evaluation/)

1. **Action**: Type "What is AI?"
2. **Action**: Click "Get Answer"
3. **Expected**: Loading state shows
4. **Expected**: Answer appears with [1] citation
5. **Expected**: Sources section shows below
6. **Expected**: Metrics visible (timing, tokens, cost)

#### Test Case 2: Citation Verification
1. **Query**: "What are the types of AI?"
2. **Expected**: Answer mentions Narrow and General AI
3. **Expected**: Citations [1], [2] present
4. **Action**: Scroll to sources
5. **Expected**: Cited sources highlighted in blue
6. **Action**: Read source content
7. **Expected**: Content matches answer claims

#### Test Case 3: Out-of-Context Query
1. **Query**: "What is the capital of France?"
2. **Expected**: Answer: "I don't have enough information..."
3. **Expected**: No citations
4. **Expected**: Empty sources or generic message

#### Test Case 4: Complex Query
1. **Query**: "How does Deep Learning relate to Machine Learning?"
2. **Expected**: Answer explains hierarchical relationship
3. **Expected**: Multiple citations
4. **Expected**: Response time < 3 seconds

#### Test Case 5: Empty Query
1. **Action**: Click "Get Answer" with empty query
2. **Expected**: Button is disabled, nothing happens

### 5. Metrics Validation

After any successful query:
- [ ] Total time displayed (should be 500-3000ms)
- [ ] Retrieval time shown
- [ ] LLM time shown
- [ ] Retrieved count = 10 (or fewer if small dataset)
- [ ] Reranked count = 3 (or fewer)
- [ ] Token counts > 0
- [ ] Cost displayed (should be $0.000xxx)

### 6. Performance Testing

#### Response Time
- [ ] Upload: < 5 seconds for 1000 words
- [ ] Query: < 3 seconds average
- [ ] No UI freezing during operations

#### Stress Test
1. Upload 5 documents back-to-back
2. Run 10 queries rapidly
3. Check for errors in console
4. Verify all queries complete

### 7. Error Handling Testing

#### Test Case 1: Invalid API Key (OpenAI)
1. Set wrong OpenAI key in `.env.local`
2. Try to upload
3. **Expected**: Clear error message
4. **Expected**: No app crash

#### Test Case 2: Network Error Simulation
1. Disconnect internet
2. Try to query
3. **Expected**: Error message displayed
4. **Expected**: App remains functional

#### Test Case 3: Supabase Down
1. Wrong Supabase URL
2. Try operations
3. **Expected**: Graceful error messages

### 8. Cross-Browser Testing

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Safari (if available)

Check:
- [ ] Layout consistent
- [ ] Buttons work
- [ ] No console errors
- [ ] Dark mode works

### 9. Responsive Design Testing

Test at breakpoints:
- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1920px)

Check:
- [ ] Layout adapts properly
- [ ] Text readable
- [ ] Buttons accessible
- [ ] No horizontal scroll

### 10. Accessibility Testing

- [ ] Tab navigation works
- [ ] Can upload with keyboard only
- [ ] Can query with Enter key
- [ ] Focus indicators visible
- [ ] Text contrast sufficient
- [ ] Screen reader friendly (basic check)

## Automated Testing (Future)

### Unit Tests
```typescript
// Example tests to add later
describe('Embeddings', () => {
  it('should chunk text correctly', async () => {
    const text = 'a'.repeat(2000);
    const chunks = await chunkText(text);
    expect(chunks.length).toBeGreaterThan(1);
  });
});
```

### Integration Tests
```typescript
describe('Upload API', () => {
  it('should process document', async () => {
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: JSON.stringify({ text: 'Test' }),
    });
    expect(res.status).toBe(200);
  });
});
```

### E2E Tests (Playwright)
```typescript
test('full flow', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('textarea', 'AI is fascinating');
  await page.click('button:has-text("Upload")');
  await expect(page.locator('text=Success')).toBeVisible();
});
```

## Test Data

### Sample Documents

**Short (for quick tests):**
```
Machine Learning is a branch of AI.
```

**Medium (for typical use):**
```
Artificial Intelligence (AI) is revolutionizing industries. Machine Learning,
a subset of AI, enables computers to learn from data without explicit programming.
Deep Learning, using neural networks, can process complex patterns in images,
speech, and text.
```

**Long (for chunking tests):**
Use the document from `evaluation/test-dataset.md`

### Sample Queries

**Simple:**
- What is AI?
- Define Machine Learning
- What is mentioned?

**Complex:**
- How do Machine Learning and Deep Learning differ?
- What are the applications of AI mentioned?
- Explain the relationship between concepts

**Edge Cases:**
- [Empty query]
- What is the meaning of life? [out of context]
- [Very long query with 500+ chars]

## Bug Report Template

```markdown
### Bug Report

**Title**: [Short description]

**Steps to Reproduce**:
1. [First step]
2. [Second step]
3. [...]

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happened]

**Environment**:
- Browser: [Chrome 120]
- OS: [Windows 11]
- Node: [18.17.0]

**Console Errors**:
```
[Paste any console errors]
```

**Screenshots**:
[Attach if relevant]
```

## Performance Benchmarks

Target metrics:
- **Page Load**: < 1 second
- **Upload (100 words)**: < 2 seconds
- **Query Response**: < 3 seconds
- **UI Responsiveness**: No freezing

## Security Checklist

- [ ] API keys not exposed in frontend
- [ ] Environment variables used correctly
- [ ] No sensitive data in console logs
- [ ] HTTPS in production
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (using Supabase SDK)

## Deployment Testing

After deploying to production:
- [ ] Live URL loads
- [ ] SSL certificate valid
- [ ] Environment variables set
- [ ] Upload works
- [ ] Query works
- [ ] No console errors
- [ ] Metrics tracking
- [ ] Error tracking configured

## Test Results Template

```markdown
## Test Run: [Date]

### Environment
- Local / Production
- Node: [version]
- Browser: [name + version]

### Results
| Test Case | Status | Notes |
|-----------|--------|-------|
| Upload basic | ✅ | Fast |
| Query with citations | ✅ | Good |
| Error handling | ⚠️ | Could be clearer |

### Issues Found
1. [Issue 1]
2. [Issue 2]

### Recommendations
- [Suggestion 1]
- [Suggestion 2]
```

---

**Next**: After completing this checklist, proceed with deployment following [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
