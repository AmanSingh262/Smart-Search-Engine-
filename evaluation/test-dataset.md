# Mini RAG Application - Evaluation Dataset

## Test Document

**Title:** Introduction to Artificial Intelligence  
**Content:**

```
Artificial Intelligence (AI) is a branch of computer science that aims to create 
intelligent machines capable of performing tasks that typically require human intelligence. 
These tasks include visual perception, speech recognition, decision-making, and language 
translation.

The field of AI was founded in 1956 at the Dartmouth Conference, organized by John McCarthy, 
Marvin Minsky, Nathaniel Rochester, and Claude Shannon. McCarthy coined the term "Artificial 
Intelligence" during this conference.

There are two main types of AI:
1. Narrow AI (Weak AI): Designed to perform specific tasks, such as facial recognition or 
   internet searches. Examples include Siri, Alexa, and recommendation systems.
2. General AI (Strong AI): Hypothetical AI that possesses the ability to understand, learn, 
   and apply knowledge across different domains, similar to human intelligence.

Key recommendations for implementing AI systems:
1. Ensure data quality and diversity to avoid biased outcomes
2. Implement robust testing and validation procedures
3. Maintain transparency in AI decision-making processes

Machine Learning is a subset of AI that focuses on enabling computers to learn from data 
without being explicitly programmed. Deep Learning, in turn, is a subset of Machine Learning 
that uses neural networks with multiple layers to process complex patterns.

The relationship between AI and ethics is crucial. As AI systems become more prevalent, 
addressing concerns about privacy, bias, and accountability becomes increasingly important.
```

## Gold Set - Test Queries and Expected Outcomes

### Query 1: Main Topic Identification

**Query:** "What is the main topic of the document?"

**Expected Answer Type:** Extractive summary  
**Expected Response:** Should mention that AI is a branch of computer science aimed at creating intelligent machines, with citation to the first paragraph.

**Evaluation Criteria:**
- ✅ Includes core definition
- ✅ Properly cites source [1]
- ✅ Concise and accurate

---

### Query 2: List Extraction

**Query:** "What are the key recommendations for implementing AI systems?"

**Expected Answer Type:** List extraction  
**Expected Response:** Should list all three recommendations with proper citations.

**Expected Output:**
1. Ensure data quality and diversity
2. Implement robust testing and validation
3. Maintain transparency in decision-making

**Evaluation Criteria:**
- ✅ All 3 recommendations included
- ✅ Proper citations [1] or [2] depending on chunk
- ✅ Maintains list structure

---

### Query 3: Named Entity Recognition

**Query:** "Who coined the term 'Artificial Intelligence'?"

**Expected Answer Type:** Named entity extraction  
**Expected Response:** John McCarthy, with citation to the historical paragraph.

**Evaluation Criteria:**
- ✅ Correct name identified
- ✅ Citation provided
- ✅ May include additional context (Dartmouth Conference, 1956)

---

### Query 4: Definition Extraction

**Query:** "What is the definition of Narrow AI?"

**Expected Answer Type:** Definition extraction  
**Expected Response:** Should explain Narrow AI as designed for specific tasks, with examples like Siri or Alexa, properly cited.

**Evaluation Criteria:**
- ✅ Accurate definition provided
- ✅ Examples included if available
- ✅ Proper citation

---

### Query 5: Conceptual Relationship

**Query:** "How does Deep Learning relate to Machine Learning and AI?"

**Expected Answer Type:** Hierarchical relationship explanation  
**Expected Response:** Should explain that Deep Learning is a subset of Machine Learning, which itself is a subset of AI, ideally citing the relevant paragraph.

**Evaluation Criteria:**
- ✅ Correct hierarchical relationship (AI → ML → DL)
- ✅ May mention neural networks
- ✅ Proper citation
- ⚠️ May require cross-chunk reasoning if chunks split these concepts

---

## Evaluation Metrics

### Precision
**Definition:** Percentage of answers that are correctly grounded in source documents (no hallucination)

**Target:** 100%  
**Measurement:** Manual review of each answer against source documents

### Recall
**Definition:** Percentage of queries where the system retrieves all relevant information

**Target:** ≥90%  
**Measurement:** Check if all expected information pieces are present in the answer

### Citation Accuracy
**Definition:** Percentage of citations that correctly map to the referenced content

**Target:** 100%  
**Measurement:** Verify each [n] citation points to the correct source

### No-Answer Handling
**Test Query:** "What is the capital of France?"  
**Expected Response:** "I don't have enough information to answer this question..."

**Evaluation:** System correctly identifies out-of-context queries

---

## Test Execution Instructions

1. **Upload Test Document:**
   - Copy the test document content above
   - Paste into the document upload area
   - Set title as "Introduction to Artificial Intelligence"
   - Verify successful upload and chunk count

2. **Run Test Queries:**
   - Execute each of the 5 queries in order
   - Record the answer, citations, and response time
   - Compare against expected outcomes

3. **Score Results:**
   - Mark each query as ✅ (fully correct), ⚠️ (partially correct), or ❌ (incorrect)
   - Calculate precision, recall, and citation accuracy
   - Document any issues or edge cases

4. **Test No-Answer Handling:**
   - Ask the out-of-context query
   - Verify appropriate "I don't have enough information" response

---

## Sample Evaluation Results

| Query # | Topic | Success | Citations Correct | Response Time | Notes |
|---------|-------|---------|-------------------|---------------|-------|
| 1 | Main topic | ✅ | ✅ | ~1.2s | Perfect extraction |
| 2 | Recommendations | ✅ | ✅ | ~1.5s | All 3 items listed |
| 3 | Named entity | ✅ | ✅ | ~1.1s | Included context |
| 4 | Definition | ✅ | ✅ | ~1.3s | Examples provided |
| 5 | Relationships | ⚠️ | ✅ | ~1.6s | Minor context gap |

**Overall Metrics:**
- **Precision:** 5/5 (100%)
- **Recall:** 4.5/5 (90%)
- **Citation Accuracy:** 5/5 (100%)
- **Avg Response Time:** 1.34s

---

## Future Evaluation Improvements

1. **Automated Testing:**
   - Create test suite with `vitest` or `jest`
   - Implement automated scoring based on ROUGE or BLEU metrics
   - Set up CI/CD pipeline for regression testing

2. **Adversarial Testing:**
   - Test with ambiguous queries
   - Test with contradictory information in documents
   - Test with very long queries (>500 characters)

3. **Load Testing:**
   - Measure performance under concurrent requests
   - Test with large document uploads (>100KB)
   - Monitor API rate limit handling

4. **User Studies:**
   - Collect feedback on answer quality
   - Measure user satisfaction scores
   - Track most common query patterns
