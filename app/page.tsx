"use client";

import { useState } from "react";
import DocumentUpload from "@/components/DocumentUpload";
import QueryInput from "@/components/QueryInput";
import AnswerDisplay from "@/components/AnswerDisplay";
import { Brain, FileText, Search, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [documentUploaded, setDocumentUploaded] = useState(false);
  const [answer, setAnswer] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUploadSuccess = () => {
    setDocumentUploaded(true);
  };

  const handleQuery = async (query: string) => {
    setLoading(true);
    setAnswer(null);

    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to process query");
      }

      setAnswer(data);
    } catch (error: any) {
      setAnswer({
        answer: `Error: ${error.message}`,
        sources: [],
        metrics: null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-indigo-500/30">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-16 pt-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="p-3 bg-neutral-900 rounded-2xl border border-neutral-800 shadow-2xl">
              <Brain className="w-8 h-8 text-indigo-400" />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-white to-neutral-400 mb-6 tracking-tight"
          >
            Intelligent RAG
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Upload documents, ask complex questions, and get precise AI-powered answers with real-time vector retrieval and verifiable citations.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-8">
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <DocumentUpload onUploadSuccess={handleUploadSuccess} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <QueryInput 
                onSubmit={handleQuery} 
                disabled={!documentUploaded || loading}
                loading={loading}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-neutral-900/50 rounded-2xl border border-neutral-800 p-6 backdrop-blur-sm"
            >
              <h3 className="text-sm font-semibold text-neutral-300 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                System Architecture
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Vector DB", value: "Supabase pgvector" },
                  { label: "Embeddings", value: "OpenAI Text-3-Small" },
                  { label: "Reranker", value: "Cohere English v3.0" },
                  { label: "LLM Engine", value: "Google Gemini 2.0 Flash" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-neutral-500">{item.label}</span>
                    <span className="text-neutral-300 font-mono">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-7"
          >
            <AnswerDisplay answer={answer} loading={loading} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
