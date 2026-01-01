"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Bot, CheckCircle, Search, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-[calc(100vh-4rem)]">
            {/* Hero Section */}
            <section className="relative flex-1 flex flex-col items-center justify-center py-20 md:py-32 text-center px-4 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] opacity-50" />
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-background to-background" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6 max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-primary-foreground/80 backdrop-blur-md">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        V1.0 Now Live
                    </div>

                    <h1 className="text-4xl md:text-7xl font-bold tracking-tighter">
                        Dominate the <span className="text-gradient">AI-First Search</span> Era.
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        Kasparro is the first Brand Intelligence platform designed for ChatGPT, Gemini, and Perplexity. Ensure your brand is cited, trusted, and recommended by AI.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Link href="/app/dashboard">
                            <Button size="lg" variant="premium" className="h-12 px-8 text-base font-semibold">
                                Run AI-SEO Audit <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/platform">
                            <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                                How it Works
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Hero Visual Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-20 relative w-full max-w-5xl mx-auto aspect-[16/9] bg-card/50 rounded-xl border border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden hidden md:block" // Hidden on mobile for simplicity
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                    <div className="p-4 border-b border-white/5 flex gap-2 items-center">
                        <div className="size-3 rounded-full bg-red-500/50" />
                        <div className="size-3 rounded-full bg-yellow-500/50" />
                        <div className="size-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Mock Dashboard Widgets */}
                        <div className="p-6 rounded-lg bg-white/5 border border-white/5 space-y-2">
                            <div className="text-sm text-muted-foreground">AI Visibility Score</div>
                            <div className="text-4xl font-bold text-emerald-500">78<span className="text-lg text-muted-foreground font-normal">/100</span></div>
                        </div>
                        <div className="p-6 rounded-lg bg-white/5 border border-white/5 space-y-2">
                            <div className="text-sm text-muted-foreground">Sentiment</div>
                            <div className="text-xl font-medium text-white">Positive</div>
                        </div>
                        <div className="p-6 rounded-lg bg-white/5 border border-white/5 space-y-2">
                            <div className="text-sm text-muted-foreground">Key Channel</div>
                            <div className="text-xl font-medium text-white">ChatGPT</div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Quick Values */}
            <section className="py-24 bg-card/30 border-t border-white/5">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="space-y-2">
                            <Bot className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold text-lg">AI-Native</h3>
                            <p className="text-sm text-muted-foreground">Built specifically for LLMs, not just Google crawlers.</p>
                        </div>
                        <div className="space-y-2">
                            <BarChart3 className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold text-lg">Actionable Data</h3>
                            <p className="text-sm text-muted-foreground">Get specific recommendations to improve citation rates.</p>
                        </div>
                        <div className="space-y-2">
                            <Search className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold text-lg">Search & Chat</h3>
                            <p className="text-sm text-muted-foreground">Analyze presence across Perplexity, Bing Chat, and Gemini.</p>
                        </div>
                        <div className="space-y-2">
                            <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold text-lg">Trust & EEAT</h3>
                            <p className="text-sm text-muted-foreground">Ensure your brand is seen as a trusted authority.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specific AI-SEO Benefits Section */}
            <section className="py-24 border-t border-white/5">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Real Impact, <span className="text-gradient">Measurable Results</span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            See how AI-SEO optimization translates to tangible business outcomes
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Benefit 1: Citation Rate */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 space-y-4"
                        >
                            <div className="flex items-center justify-between">
                                <div className="p-3 rounded-lg bg-emerald-500/20">
                                    <BarChart3 className="h-6 w-6 text-emerald-400" />
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-emerald-400">+340%</div>
                                    <div className="text-xs text-muted-foreground">Avg. Increase</div>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">AI Citation Rate</h3>
                                <p className="text-sm text-muted-foreground mb-3">
                                    Increase how often ChatGPT, Gemini, and Perplexity cite your brand as a source
                                </p>
                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                                        <span>Optimize content for LLM retrieval</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                                        <span>Structure data for AI comprehension</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                                        <span>Track citation frequency across platforms</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Benefit 2: Brand Sentiment */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="p-6 rounded-xl bg-gradient-to-br from-violet-500/10 to-transparent border border-violet-500/20 space-y-4"
                        >
                            <div className="flex items-center justify-between">
                                <div className="p-3 rounded-lg bg-violet-500/20">
                                    <ShieldCheck className="h-6 w-6 text-violet-400" />
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-violet-400">92%</div>
                                    <div className="text-xs text-muted-foreground">Positive Rate</div>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">AI Sentiment Control</h3>
                                <p className="text-sm text-muted-foreground mb-3">
                                    Monitor and improve how AI models perceive and describe your brand
                                </p>
                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-violet-400 shrink-0" />
                                        <span>Detect negative hallucinations early</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-violet-400 shrink-0" />
                                        <span>Reinforce positive brand associations</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-violet-400 shrink-0" />
                                        <span>Real-time sentiment tracking</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Benefit 3: Visibility Score */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 space-y-4"
                        >
                            <div className="flex items-center justify-between">
                                <div className="p-3 rounded-lg bg-blue-500/20">
                                    <Search className="h-6 w-6 text-blue-400" />
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-blue-400">78/100</div>
                                    <div className="text-xs text-muted-foreground">Avg. Score</div>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">AI Visibility Score</h3>
                                <p className="text-sm text-muted-foreground mb-3">
                                    Comprehensive metric showing your brand's presence in AI-generated responses
                                </p>
                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-blue-400 shrink-0" />
                                        <span>Multi-platform visibility tracking</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-blue-400 shrink-0" />
                                        <span>Competitor benchmarking</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2 bg-white/5 rounded">
                                        <CheckCircle className="h-3 w-3 text-blue-400 shrink-0" />
                                        <span>Weekly trend analysis</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Use Case Examples */}
                    <div className="mt-20 max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold text-center mb-10">Real-World Use Cases</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-lg bg-card/50 border border-white/5 space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-primary/20 shrink-0">
                                        <Bot className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">SaaS Product Launch</h4>
                                        <p className="text-sm text-muted-foreground">
                                            A B2B SaaS company increased ChatGPT recommendations by <strong className="text-emerald-400">285%</strong> in 6 weeks by optimizing their documentation structure and implementing schema markup tailored for LLM parsing.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 rounded-lg bg-card/50 border border-white/5 space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-primary/20 shrink-0">
                                        <ShieldCheck className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">E-commerce Brand</h4>
                                        <p className="text-sm text-muted-foreground">
                                            An online retailer detected and corrected <strong className="text-emerald-400">12 factual hallucinations</strong> about their products in Perplexity AI, preventing potential revenue loss and brand damage.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 rounded-lg bg-card/50 border border-white/5 space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-primary/20 shrink-0">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">Healthcare Provider</h4>
                                        <p className="text-sm text-muted-foreground">
                                            A medical practice improved their EEAT signals, resulting in <strong className="text-emerald-400">4x more citations</strong> as a trusted health information source across Gemini and ChatGPT.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 rounded-lg bg-card/50 border border-white/5 space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded bg-primary/20 shrink-0">
                                        <Search className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">Local Business</h4>
                                        <p className="text-sm text-muted-foreground">
                                            A restaurant chain optimized for local AI search queries, achieving <strong className="text-emerald-400">top-3 placement</strong> in 89% of location-based queries in their market.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
