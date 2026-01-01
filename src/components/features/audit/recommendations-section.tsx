"use client";

import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { type AuditRecommendation } from "@/data/audit-data";

interface RecommendationsSectionProps {
    recommendations: AuditRecommendation[];
}

export function RecommendationsSection({ recommendations }: RecommendationsSectionProps) {
    return (
        <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
                <CheckCircle className="size-4 text-emerald-500" /> Recommendations
            </h3>
            <div className="grid gap-4">
                {recommendations.map((rec) => (
                    <div key={rec.id} className="flex items-center justify-between p-4 rounded-lg border border-white/5 bg-white/5 hover:border-primary/20 transition-colors">
                        <div className="flex items-start gap-4">
                            <div className="mt-1 flex items-center justify-center size-6 rounded-full bg-primary/20 text-primary text-xs font-bold">
                                !
                            </div>
                            <div>
                                <div className="font-medium">{rec.title}</div>
                                <div className="text-sm text-muted-foreground">{rec.action}</div>
                            </div>
                        </div>
                        <div className={cn(
                            "px-2 py-1 rounded text-xs font-medium uppercase",
                            rec.impact === "high" ? "bg-primary/20 text-primary" : "bg-white/10 text-muted-foreground"
                        )}>
                            {rec.impact} Impact
                        </div>
                    </div>
                ))}
                {recommendations.length === 0 && (
                    <p className="text-sm text-muted-foreground">No recommendations at this time.</p>
                )}
            </div>
        </div>
    );
}
