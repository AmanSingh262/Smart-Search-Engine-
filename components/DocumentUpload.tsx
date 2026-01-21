"use client";

import { useState, ChangeEvent } from "react";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentUploadProps {
  onUploadSuccess: () => void;
}

export default function DocumentUpload({ onUploadSuccess }: DocumentUploadProps) {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleUpload = async () => {
    if (!text.trim()) {
      setMessage({ type: "error", text: "Please enter some text to upload" });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text.trim(),
          title: title.trim() || "Untitled Document",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setMessage({
        type: "success",
        text: `Successfully processed & indexed ${data.chunks} vector chunks.`,
      });
      setText("");
      setTitle("");
      onUploadSuccess();
    } catch (error: any) {
      setMessage({
        type: "error",
        text: error.message || "Failed to upload document",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("text/") && !file.name.endsWith(".txt")) {
      setMessage({ type: "error", text: "Please upload a text file" });
      return;
    }

    try {
      const content = await file.text();
      setText(content);
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
      setMessage({ type: "success", text: `Loaded content from ${file.name}` });
    } catch (error) {
      setMessage({ type: "error", text: "Failed to read file" });
    }
  };

  return (
    <div className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden group hover:border-neutral-700 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
            <Upload className="w-5 h-5 text-indigo-400" />
          </div>
          <h2 className="text-xl font-semibold text-white">
            Upload Context
          </h2>
        </div>

        <div className="space-y-5">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Document Title (Optional)"
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm text-white placeholder-neutral-500 transition-all outline-none"
              disabled={loading}
            />
          </div>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste text or drag & drop a file..."
              rows={6}
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm text-neutral-300 placeholder-neutral-600 transition-all outline-none resize-none scrollbar-thin scrollbar-thumb-neutral-800"
              disabled={loading}
            />
            <div className="absolute bottom-3 right-3 text-xs text-neutral-600 font-mono">
              {text.length} chars
            </div>
          </div>

          <div className="flex gap-3">
            <label className="flex-1 cursor-pointer">
              <input
                type="file"
                accept=".txt,text/*"
                onChange={handleFileUpload}
                className="hidden"
                disabled={loading}
              />
              <div className="h-full flex items-center justify-center gap-2 px-4 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-xl text-sm font-medium text-neutral-300 transition-all">
                <FileText className="w-4 h-4" />
                <span>Choose File</span>
              </div>
            </label>

            <button
              onClick={handleUpload}
              disabled={loading || !text.trim()}
              className="flex-[2] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-medium py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Vectors...</span>
                </>
              ) : (
                <>
                  <span>Process & Index</span>
                </>
              )}
            </button>
          </div>

          {message && (
            <div
              className={cn(
                "flex items-center gap-3 p-4 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-2",
                message.type === "success"
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              )}
            >
              {message.type === "success" ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
              {message.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
