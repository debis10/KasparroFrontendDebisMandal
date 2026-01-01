"use client";

import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { type AuditIssue } from "@/data/audit-data";

interface IssuesSectionProps {
    issues: AuditIssue[];
}

export function IssuesSection({ issues }: IssuesSectionProps) {
    return (
        <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="size-4 text-amber-500" /> Active Issues
            </h3>
            {issues.length === 0 ? (
                <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-lg text-sm border border-emerald-500/20 flex items-center gap-2">
                    <CheckCircle className="size-4" /> No active issues found.
                </div>
            ) : (
                <div className="space-y-3">
                    {issues.map((issue) => (
                        <div key={issue.id} className="p-3 bg-red-500/5 rounded-lg border border-red-500/10 text-sm flex gap-3">
                            <AlertCircle className={cn("size-4 shrink-0 mt-0.5", issue.severity === "critical" ? "text-red-500" : "text-amber-500")} />
                            <div>
                                <div className="font-medium text-foreground">{issue.title}</div>
                                <div className="text-muted-foreground">{issue.description}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
