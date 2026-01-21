"use client";

import { useState, FormEvent, useRef, useEffect } from "react";
import { Search, Send, Sparkles, Command, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface QueryInputProps {
  onSubmit: (query: string) => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function QueryInput({ onSubmit, disabled, loading }: QueryInputProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && !disabled) {
      onSubmit(query.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const exampleQueries = [
    "What is the main topic discussed?",
    "Summarize the key points", 
    "What are the recommendations?",
  ];

  const handleExampleClick = (example: string) => {
    if (!disabled) {
      setQuery(example);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="h-full flex flex-col bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden group hover:border-neutral-700 transition-all duration-300">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
          </div>
          <h2 className="text-xl font-semibold text-white">
            Ask Intelligent Questions
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4">
          <div className="relative flex-1 group/input">
            <textarea
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={disabled ? "Please upload a document to start analyzing..." : "Ask a question about your document..."}
              className={cn(
                "w-full h-full min-h-[120px] px-4 py-4 pr-12 bg-neutral-950 border border-neutral-800 rounded-xl",
                "focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500",
                "text-base text-white placeholder-neutral-500 transition-all outline-none resize-none",
                "scrollbar-thin scrollbar-thumb-neutral-800",
                disabled && "opacity-50 cursor-not-allowed bg-neutral-900"
              )}
              disabled={disabled}
            />
            <div className="absolute bottom-3 right-3">
              <button
                type="submit"
                disabled={disabled || !query.trim() || loading}
                className={cn(
                  "p-2 rounded-lg transition-all duration-200",
                  query.trim() && !disabled && !loading
                    ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25"
                    : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                )}
              >
                {loading ? (
                  <Sparkles className="w-4 h-4 animate-pulse" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

           {!disabled && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 uppercase tracking-wider">
                <Command className="w-3 h-3" />
                <span>Suggested Queries</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {exampleQueries.map((example, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleExampleClick(example)}
                    className="group flex items-center gap-2 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg text-xs text-neutral-300 transition-all hover:border-indigo-500/50 hover:text-white"
                  >
                    <Sparkles className="w-3 h-3 text-indigo-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
