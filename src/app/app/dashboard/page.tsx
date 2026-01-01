"use client";

import { CURRENT_BRAND } from "@/data/audit-data";
import { formatScore, getScoreColor } from "@/lib/utils";
import { ArrowUpRight, Calendar, CheckCircle2, Search, Zap } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground mt-1">
                        Overview for <span className="text-foreground font-medium">{CURRENT_BRAND.name}</span>
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground border border-white/10 rounded-full px-4 py-1.5 bg-card/50">
                    <Calendar className="size-4" />
                    Last Audit: {new Date(CURRENT_BRAND.lastAuditDate).toLocaleDateString()}
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Score Card 1 */}
                <div className="p-6 rounded-xl border border-white/5 bg-card hover:bg-card/80 transition-colors shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">AI Visibility</span>
                        <Search className="size-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-end gap-2">
                        <div className={`text-4xl font-bold ${getScoreColor(CURRENT_BRAND.aiVisibilityScore)}`}>
                            {formatScore(CURRENT_BRAND.aiVisibilityScore)}
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">/ 100</div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground flex items-center gap-1">
                        <span className="text-emerald-500 font-medium flex items-center"><ArrowUpRight className="size-3" /> +4%</span> vs last month
                    </div>
                </div>

                {/* Score Card 2 */}
                <div className="p-6 rounded-xl border border-white/5 bg-card hover:bg-card/80 transition-colors shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Trust / EEAT</span>
                        <CheckCircle2 className="size-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-end gap-2">
                        <div className={`text-4xl font-bold ${getScoreColor(CURRENT_BRAND.trustScore)}`}>
                            {formatScore(CURRENT_BRAND.trustScore)}
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">/ 100</div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground flex items-center gap-1">
                        <span className="text-emerald-500 font-medium flex items-center"><ArrowUpRight className="size-3" /> +12%</span> vs last month
                    </div>
                </div>

                {/* Score Card 3 */}
                <div className="p-6 rounded-xl border border-white/5 bg-card hover:bg-card/80 transition-colors shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Keyword Coverage</span>
                        <Zap className="size-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-end gap-2">
                        <div className={`text-4xl font-bold text-foreground`}>
                            {CURRENT_BRAND.keywordCoverage}%
                        </div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground flex items-center gap-1">
                        <span className="text-rose-500 font-medium flex items-center"><ArrowUpRight className="size-3" /> -2%</span> vs last month
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="p-6 rounded-xl border border-white/5 bg-primary/10 flex flex-col justify-center items-center text-center gap-4">
                    <div className="text-sm font-medium">Ready for a new scan?</div>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full">
                        Run Manual Audit
                    </button>
                </div>
            </div>

            {/* Placeholder for chart or detailed activity */}
            <div className="rounded-xl border border-white/5 bg-card h-96 flex items-center justify-center text-muted-foreground">
                [Detailed activity chart placeholder]
            </div>
        </div>
    );
}
