"use client";

import { motion } from "framer-motion";
import { ArrowDown, Box, Braces, Database, Layers, Server } from "lucide-react";

export default function ArchitecturePage() {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-3xl font-bold tracking-tight">System Architecture</h1>
                <p className="text-muted-foreground">Visualizing how Kasparro processes brand intelligence.</p>
            </div>

            <div className="flex flex-col items-center space-y-8">

                {/* Layer 1: Input Assembler */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-3xl p-6 rounded-xl border border-white/10 bg-card/50 backdrop-blur-sm relative"
                >
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground -rotate-90 hidden xl:block">INGESTION</div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded bg-blue-500/20 text-blue-500"><Database className="size-6" /></div>
                        <div>
                            <h3 className="text-lg font-bold font-mono">InputAssembler</h3>
                            <p className="text-sm text-muted-foreground">Aggregates signals from search, social, and crawling.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-3 bg-background rounded border border-white/5 text-xs font-mono text-center">SERP Data</div>
                        <div className="p-3 bg-background rounded border border-white/5 text-xs font-mono text-center">Brand Mention Stream</div>
                        <div className="p-3 bg-background rounded border border-white/5 text-xs font-mono text-center">Knowledge Graph API</div>
                    </div>
                </motion.div>

                <ArrowDown className="text-muted-foreground/30 size-8" />

                {/* Layer 2: ContextPack */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-3xl p-6 rounded-xl border border-primary/30 bg-primary/5 backdrop-blur-sm relative ring-1 ring-primary/20"
                >
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground -rotate-90 hidden xl:block">PROCESSING</div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded bg-primary/20 text-primary"><Braces className="size-6" /></div>
                        <div>
                            <h3 className="text-lg font-bold font-mono text-primary">ContextPack</h3>
                            <p className="text-sm text-muted-foreground">Normalizes data and injects brand context for LLM evaluation.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        <div className="min-w-[120px] p-3 bg-primary/10 rounded border border-primary/20 text-xs font-mono text-center flex flex-col gap-2">
                            <span className="font-bold">Normalization</span>
                            <span className="text-[10px] opacity-70">JSON-LD Standard</span>
                        </div>
                        <div className="min-w-[120px] p-3 bg-primary/10 rounded border border-primary/20 text-xs font-mono text-center flex flex-col gap-2">
                            <span className="font-bold">Enrichment</span>
                            <span className="text-[10px] opacity-70">Entity Linking</span>
                        </div>
                        <div className="min-w-[120px] p-3 bg-primary/10 rounded border border-primary/20 text-xs font-mono text-center flex flex-col gap-2">
                            <span className="font-bold">Vectorization</span>
                            <span className="text-[10px] opacity-70">Embeddings</span>
                        </div>
                    </div>
                </motion.div>

                <ArrowDown className="text-muted-foreground/30 size-8" />

                {/* Layer 3: Audit Modules */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="w-full max-w-3xl p-6 rounded-xl border border-white/10 bg-card/50 backdrop-blur-sm relative"
                >
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground -rotate-90 hidden xl:block">ANALYSIS</div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 rounded bg-emerald-500/20 text-emerald-500"><Layers className="size-6" /></div>
                        <div>
                            <h3 className="text-lg font-bold font-mono">Audit Modules</h3>
                            <p className="text-sm text-muted-foreground">Parallel evaluation agents tailored for specific SEO verticals.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {["Visibility", "Sentiment", "Trust", "Technical", "Competitor", "Hallucination", "Context"].map((mod) => (
                            <div key={mod} className="p-2 bg-background rounded border border-white/5 text-xs text-center hover:border-emerald-500/50 transition-colors cursor-default">
                                {mod} Utils
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
