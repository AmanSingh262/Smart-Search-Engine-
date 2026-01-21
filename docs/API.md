# API Reference

## Overview

The Mini RAG Application exposes two main API endpoints:

- `POST /api/upload` - Upload and process documents
- `POST /api/query` - Query the RAG system

All endpoints return JSON responses and use standard HTTP status codes.

---

## Upload API

### `POST /api/upload`

Upload a document to be processed, chunked, and stored in the vector database.

#### Request

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "text": "string (required, min 10 chars)",
  "title": "string (optional)",
  "section": "string (optional)"
}
```

**Example:**
```json
{
  "text": "Artificial Intelligence is a fascinating field...",
  "title": "Introduction to AI",
  "section": "Chapter 1"
}
```

#### Response

**Success (200):**
```json
{
  "success": true,
  "message": "Document uploaded successfully",
  "chunks": 5
}
```

**Error (400):**
```json
{
  "error": "Text is required and must be a string"
}
```

**Error (500):**
```json
{
  "error": "Failed to process document"
}
```

#### Processing Steps

1. Text is split into chunks (1000 chars, 150 overlap)
2. Each chunk is embedded using OpenAI text-embedding-3-small
3. Chunks are stored in Supabase with metadata
4. Returns number of chunks created

---

## Query API

### `POST /api/query`

Query the RAG system to get AI-powered answers with citations.

#### Request

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "query": "string (required, min 3 chars)"
}
```

**Example:**
```json
{
  "query": "What are the main types of AI?"
}
```

#### Response

**Success (200):**
```json
{
  "answer": "There are two main types of AI: Narrow AI (Weak AI) and General AI (Strong AI) [1][2].",
  "citations": [1, 2],
  "sources": [
    {
      "index": 1,
      "content": "There are two main types of AI: Narrow AI...",
      "metadata": {
        "source_id": "uuid",
        "title": "Introduction to AI",
        "section": "main",
        "position": 2,
        "chunk_index": 2,
        "timestamp": "2026-01-21T12:00:00Z"
      }
    }
  ],
  "hasAnswer": true,
  "metrics": {
    "timing": {
      "total": 1523,
      "retrieval": 342,
      "llm": 1181
    },
    "retrieval": {
      "retrieved": 10,
      "reranked": 3
    },
    "tokens": {
      "query": 15,
      "context": 750,
      "output": 120,
      "total": 885
    },
    "costs": {
      "embedding": 0.000003,
      "llmInput": 0.000115,
      "llmOutput": 0.000072,
      "total": 0.000190,
      "formatted": "$0.000190"
    }
  }
}
```

**No Answer Found:**
```json
{
  "answer": "I don't have enough information to answer this question based on the provided context.",
  "citations": [],
  "sources": [],
  "hasAnswer": false,
  "metrics": { ... }
}
```

**Error (400):**
```json
{
  "error": "Query is required and must be a string"
}
```

**Error (500):**
```json
{
  "error": "Internal server error",
  "answer": "An error occurred while processing your query.",
  "sources": [],
  "citations": [],
  "hasAnswer": false
}
```

#### Processing Pipeline

1. **Query Embedding**: Generate embedding for the query
2. **Similarity Search**: Find top 10 similar chunks in Supabase
3. **Reranking**: Use Cohere to rerank and select top 3
4. **Answer Generation**: Pass context to Gemini LLM
5. **Citation Extraction**: Parse [n] citations from answer
6. **Metrics Calculation**: Compute timing and cost estimates

---

## Response Schema

### Source Object

```typescript
interface Source {
  index: number;          // Citation number [1], [2], etc.
  content: string;        // Chunk text content
  metadata: {
    source_id: string;    // Document identifier
    title?: string;       // Document title
    section?: string;     // Document section
    position: number;     // Chunk position in document
    chunk_index: number;  // Same as position
    timestamp: string;    // ISO 8601 timestamp
  };
}
```

### Metrics Object

```typescript
interface Metrics {
  timing: {
    total: number;        // Total request time (ms)
    retrieval: number;    // Retrieval + rerank time (ms)
    llm: number;          // LLM generation time (ms)
  };
  retrieval: {
    retrieved: number;    // Number of docs from similarity search
    reranked: number;     // Number of docs after reranking
  };
  tokens: {
    query: number;        // Estimated query tokens
    context: number;      // Estimated context tokens
    output: number;       // Estimated output tokens
    total: number;        // Sum of all tokens
  };
  costs: {
    embedding: number;    // Embedding cost ($)
    llmInput: number;     // LLM input cost ($)
    llmOutput: number;    // LLM output cost ($)
    total: number;        // Total cost ($)
    formatted: string;    // Formatted cost string
  };
}
```

---

## Rate Limits

### Free Tier Limits

| Service | Limit | Notes |
|---------|-------|-------|
| OpenAI | 3,000 RPM | Embeddings |
| Cohere | 10,000 requests/month | Reranking |
| Gemini | 1,500 RPD | LLM calls |
| Supabase | 500 MB database | Storage |

### Handling Rate Limits

- Implement exponential backoff for retries
- Cache frequent queries (future enhancement)
- Use batch processing for multiple uploads

---

## Error Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 400 | Bad Request (invalid input) |
| 429 | Too Many Requests (rate limited) |
| 500 | Internal Server Error |
| 503 | Service Unavailable (API down) |

---

## Testing with cURL

### Upload Document

```bash
curl -X POST http://localhost:3000/api/upload \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Artificial Intelligence is the simulation of human intelligence by machines...",
    "title": "AI Basics"
  }'
```

### Query System

```bash
curl -X POST http://localhost:3000/api/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is Artificial Intelligence?"
  }'
```

---

## TypeScript SDK (Optional Future Enhancement)

```typescript
// Example usage
import { MiniRAGClient } from '@mini-rag/client';

const client = new MiniRAGClient('https://your-app.vercel.app');

await client.upload({
  text: 'Your document...',
  title: 'Document Title'
});

const result = await client.query('Your question?');
console.log(result.answer);
```
