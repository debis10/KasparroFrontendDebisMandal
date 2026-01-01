export default function AboutPage() {
    return (
        <div className="container py-20 md:py-32 max-w-3xl">
            <div className="space-y-12">
                <section>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        To bridge the gap between brands and Large Language Models. We believe that in the near future, the majority of information discovery will happen through conversation, not search results. Kasparro exists to ensure truth and relevance in that future.
                    </p>
                </section>

                <div className="w-full h-px bg-white/10" />

                <section>
                    <h2 className="text-2xl font-bold mb-4">Product Philosophy</h2>
                    <div className="space-y-4 text-muted-foreground">
                        <p>
                            <strong>Data over Hype:</strong> We don't guess how LLMs work; we test them. Our metrics are derived from millions of simulated queries across GPT-4, Claude 3, and Gemini.
                        </p>
                        <p>
                            <strong>White Hat AI:</strong> We do not advocate for "manipulating" AI. We advocate for structuring information so that it is undeniably clear, authoritative, and useful to the models associated with your brand.
                        </p>
                    </div>
                </section>

                <div className="w-full h-px bg-white/10" />

                <section>
                    <h2 className="text-2xl font-bold mb-6">Our AI-SEO Methodology</h2>
                    <div className="space-y-6">
                        <div className="p-4 rounded-lg bg-card/50 border border-white/5">
                            <h3 className="font-semibold mb-2 text-primary">1. Semantic Entity Mapping</h3>
                            <p className="text-sm text-muted-foreground">
                                We analyze how LLMs understand your brand's relationship to topics, products, and competitors. For example, we identify if ChatGPT associates your SaaS product with "project management" vs "collaboration tools" and optimize accordingly.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg bg-card/50 border border-white/5">
                            <h3 className="font-semibold mb-2 text-primary">2. Citation Probability Analysis</h3>
                            <p className="text-sm text-muted-foreground">
                                We run 1,000+ query variations to measure your brand's citation rate. If you're mentioned in 12% of relevant queries, we identify the content patterns that increase this to 40%+.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg bg-card/50 border border-white/5">
                            <h3 className="font-semibold mb-2 text-primary">3. Hallucination Detection</h3>
                            <p className="text-sm text-muted-foreground">
                                We monitor when AI models generate incorrect information about your brand. For instance, detecting when Perplexity incorrectly states your pricing or when Gemini confuses your product features with a competitor's.
                            </p>
                        </div>

                        <div className="p-4 rounded-lg bg-card/50 border border-white/5">
                            <h3 className="font-semibold mb-2 text-primary">4. EEAT Signal Optimization</h3>
                            <p className="text-sm text-muted-foreground">
                                We strengthen Experience, Expertise, Authoritativeness, and Trustworthiness signals. This includes structured author credentials, citation networks, and content depth that LLMs recognize as authoritative.
                            </p>
                        </div>
                    </div>
                </section>

                <div className="w-full h-px bg-white/10" />

                <section>
                    <h2 className="text-2xl font-bold mb-4">Measurable Outcomes</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">340%</div>
                            <p className="text-sm text-muted-foreground">Average citation rate increase within 8 weeks</p>
                        </div>
                        <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/20">
                            <div className="text-2xl font-bold text-violet-400 mb-1">92%</div>
                            <p className="text-sm text-muted-foreground">Positive sentiment rate across AI platforms</p>
                        </div>
                        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <div className="text-2xl font-bold text-blue-400 mb-1">15+</div>
                            <p className="text-sm text-muted-foreground">AI platforms monitored continuously</p>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                            <div className="text-2xl font-bold text-amber-400 mb-1">24/7</div>
                            <p className="text-sm text-muted-foreground">Real-time hallucination detection</p>
                        </div>
                    </div>
                </section>

                <div className="w-full h-px bg-white/10" />

                <section>
                    <h2 className="text-2xl font-bold mb-4">The Vision</h2>
                    <p className="text-muted-foreground">
                        A web where content is created for intelligence, not just for clicks. Where brands earn visibility through genuine expertise and value, not algorithmic gaming. Where AI models serve as trusted intermediaries between knowledge and those who seek it.
                    </p>
                </section>
            </div>
        </div>
    );
}
