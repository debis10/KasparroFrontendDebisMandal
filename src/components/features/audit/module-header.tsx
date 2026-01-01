"use client";

import { cn, getScoreColor } from "@/lib/utils";
import { type AuditModule } from "@/data/audit-data";

interface ModuleHeaderProps {
    module: AuditModule;
}

export function ModuleHeader({ module }: ModuleHeaderProps) {
    return (
        <div className="flex items-start justify-between">
            <div>
                <h2 className="text-2xl font-bold">{module.name}</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl">{module.description}</p>
            </div>
            <div className="flex flex-col items-end">
                <div className="text-sm text-muted-foreground mb-1">Module Score</div>
                <div className={cn("text-5xl font-bold", getScoreColor(module.score))}>{module.score}</div>
            </div>
        </div>
    );
}
