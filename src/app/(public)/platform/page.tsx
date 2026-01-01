"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, FileText, Globe, Layers, Sparkles } from "lucide-react";

export default function PlatformPage() {
    return (
        <div className="container py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">How Kasparro Works</h1>
                <p className="text-xl text-muted-foreground">
                    Our pipeline ingests brand signals, analyzes them against LLM knowledge bases, and delivers actionable intelligence.
                </p>
            </div>

            {/* Pipeline Visual */}
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                {/* Step 1: Input */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="p-8 rounded-2xl bg-card border border-white/5 relative group hover:border-primary/50 transition-colors"
                >
                    <div className="absolute -top-4 -left-4 size-8 rounded-full bg-primary flex items-center justify-center font-bold text-white">1</div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Globe className="size-5" /> Data Sources</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2 bg-white/5 p-2 rounded">Branded Search Queries</li>
                        <li className="flex items-center gap-2 bg-white/5 p-2 rounded">Social & News Mentions</li>
                        <li className="flex items-center gap-2 bg-white/5 p-2 rounded">Technical SEO Signals</li>
                    </ul>
                </motion.div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center text-muted-foreground">
                    <ArrowRight className="size-8" />
                </div>

                {/* Step 2: Processing */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 relative"
                >
                    <div className="absolute -top-4 -left-4 size-8 rounded-full bg-primary flex items-center justify-center font-bold text-white">2</div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Sparkles className="size-5" /> AI Engine</h3>
                    <div className="space-y-4">
                        <div className="p-3 bg-primary/20 rounded border border-primary/20 text-center text-sm font-medium">Context Analysis</div>
                        <div className="p-3 bg-primary/20 rounded border border-primary/20 text-center text-sm font-medium">Sentiment Evaluation</div>
                        <div className="p-3 bg-primary/20 rounded border border-primary/20 text-center text-sm font-medium">Hallucination Check</div>
                    </div>
                </motion.div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center text-muted-foreground">
                    <ArrowRight className="size-8" />
                </div>

                {/* Step 3: Output */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-8 rounded-2xl bg-card border border-white/5 relative group hover:border-emerald-500/50 transition-colors"
                >
                    <div className="absolute -top-4 -left-4 size-8 rounded-full bg-primary flex items-center justify-center font-bold text-white">3</div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Layers className="size-5" /> Intelligence</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2 bg-emerald-500/10 p-2 rounded text-emerald-500">Visibility Scores</li>
                        <li className="flex items-center gap-2 bg-emerald-500/10 p-2 rounded text-emerald-500">Citation Opportunities</li>
                        <li className="flex items-center gap-2 bg-emerald-500/10 p-2 rounded text-emerald-500">Risk Alerts</li>
                    </ul>
                </motion.div>
            </div>

            {/* Differentiation */}
            <div className="mt-32 max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-12 text-center">Why different?</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-6 rounded-xl border border-red-500/20 bg-red-500/5">
                        <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-red-400">Traditional SEO</h3>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Focus on 10 blue links</li>
                            <li>Keywords stuffing</li>
                            <li>Backlink volume</li>
                            <li>Static algorithms</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                        <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-emerald-400">Kasparro AI-ESO</h3>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Focus on Generative Responses</li>
                            <li>Entity Authority & Trust</li>
                            <li>Semantic connection</li>
                            <li>Probabilistic LLM behaviors</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
