"use client";

import { Bot, FileText, Cpu, Clock, Zap, DollarSign, Database, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnswerDisplayProps {
  answer: any;
  loading?: boolean;
}

export default function AnswerDisplay({ answer, loading }: AnswerDisplayProps) {
  if (loading) {
    return (
      <div className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden p-8 h-full min-h-[400px]">
        <div className="flex flex-col gap-6 animate-pulse">
          <div className="h-4 bg-indigo-500/10 rounded-full w-3/4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-neutral-800 rounded-full w-full"></div>
            <div className="h-3 bg-neutral-800 rounded-full w-5/6"></div>
            <div className="h-3 bg-neutral-800 rounded-full w-4/6"></div>
          </div>
          <div className="flex gap-4 mt-8">
            <div className="h-12 w-24 bg-neutral-800 rounded-xl"></div>
            <div className="h-12 w-24 bg-neutral-800 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!answer) {
    return (
      <div className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden p-8 h-full min-h-[400px] flex items-center justify-center text-center">
        <div className="max-w-md space-y-4">
          <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
            <Bot className="w-8 h-8 text-neutral-500" />
          </div>
          <h3 className="text-lg font-medium text-white">AI Analysis Ready</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Your contextual insights will appear here after your query is processed. 
            The system will analyze vector embeddings and generate a grounded response.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Answer Board */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden"
      >
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Bot className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">
              Generated Response
            </h2>
          </div>
          
          <div className="prose prose-invert prose-p:text-neutral-300 prose-headings:text-white max-w-none">
            <div className="text-base leading-7 whitespace-pre-wrap font-light">
              {answer.answer}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sources Grid */}
      {answer.sources && answer.sources.length > 0 && (
         <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <Database className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              Sourced Context
            </h3>
          </div>

          <div className="space-y-3">
            {answer.sources.map((source: any, idx: number) => (
              <div
                key={source.index || idx}
                className={cn(
                  "group p-4 rounded-xl border transition-all duration-300",
                  answer.citations?.includes(source.index)
                    ? "bg-indigo-900/10 border-indigo-500/30 hover:bg-indigo-900/20"
                    : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
                )}
              >
                <div className="flex items-start gap-4">
                  <span className={cn(
                    "flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold",
                    answer.citations?.includes(source.index)
                      ? "bg-indigo-500 text-white"
                      : "bg-neutral-800 text-neutral-400"
                  )}>
                    {source.index}
                  </span>
                  
                  <div className="flex-1 space-y-2">
                    <p className="text-sm text-neutral-300 leading-relaxed font-mono">
                      {source.content}
                    </p>
                    {source.metadata && (
                      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-neutral-800/50">
                        {source.metadata.title && (
                          <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                            <FileText className="w-3 h-3" />
                            <span className="font-medium text-neutral-400">
                              {source.metadata.title}
                            </span>
                          </div>
                        )}
                        {source.metadata.section && (
                          <>
                            <div className="w-1 h-1 rounded-full bg-neutral-700" />
                            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                              <ChevronRight className="w-3 h-3" />
                              <span>{source.metadata.section}</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Metrics Dashboard */}
      {answer.metrics && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-neutral-900 rounded-3xl border border-neutral-800 shadow-xl overflow-hidden p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Cpu className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              System Telemetry
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard 
              icon={Clock}
              label="Latency"
              value={`${answer.metrics.timing.total}ms`}
              color="text-amber-400"
            />
            <MetricCard 
              icon={Database}
              label="Retrieved"
              value={`${answer.metrics.retrieval.retrieved} chunks`}
              color="text-cyan-400"
            />
            <MetricCard 
              icon={Zap}
              label="Tokens"
              value={answer.metrics.tokens.total}
              color="text-purple-400"
            />
            <MetricCard 
              icon={DollarSign}
              label="Est. Cost"
              value={answer.metrics.costs.formatted}
              color="text-green-400"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 hover:border-neutral-700 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-lg font-mono font-semibold text-white">
        {value}
      </div>
    </div>
  );
}
