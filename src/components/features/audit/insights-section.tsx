"use client";

import { Info } from "lucide-react";

interface InsightsSectionProps {
    insights: string[];
}

export function InsightsSection({ insights }: InsightsSectionProps) {
    return (
        <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
                <Info className="size-4 text-primary" /> Key Insights
            </h3>
            <div className="space-y-3">
                {insights.map((insight, i) => (
                    <div key={i} className="p-3 bg-card/50 rounded-lg border border-white/5 text-sm">
                        {insight}
                    </div>
                ))}
            </div>
        </div>
    );
}
