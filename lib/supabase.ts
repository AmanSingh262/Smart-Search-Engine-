import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'Content-Type': 'application/json',
    },
  },
});

// Database types
export interface Document {
  id: string;
  content: string;
  embedding: number[];
  metadata: {
    source_id: string;
    title?: string;
    section?: string;
    position: number;
    chunk_index: number;
    timestamp: string;
  };
  created_at: string;
}

export interface SearchResult {
  id: string;
  content: string;
  metadata: Document['metadata'];
  similarity: number;
}
