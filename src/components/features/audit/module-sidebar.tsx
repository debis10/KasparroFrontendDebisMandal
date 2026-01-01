"use client";

import { cn, getScoreColor } from "@/lib/utils";
import { type AuditModule } from "@/data/audit-data";

interface ModuleSidebarProps {
    modules: AuditModule[];
    selectedModuleId: string;
    onSelectModule: (id: string) => void;
}

export function ModuleSidebar({ modules, selectedModuleId, onSelectModule }: ModuleSidebarProps) {
    return (
        <div className="space-y-2">
            {modules.map((module) => (
                <button
                    key={module.id}
                    onClick={() => onSelectModule(module.id)}
                    className={cn(
                        "w-full flex items-center justify-between p-4 rounded-lg border transition-all text-left group",
                        selectedModuleId === module.id
                            ? "bg-primary/5 border-primary/20 shadow-sm"
                            : "bg-card border-transparent hover:bg-card/80"
                    )}
                >
                    <div>
                        <div className={cn("font-medium", selectedModuleId === module.id ? "text-primary" : "text-foreground")}>
                            {module.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{module.description}</div>
                    </div>
                    <div className={cn("font-bold text-sm", getScoreColor(module.score))}>
                        {module.score}
                    </div>
                </button>
            ))}
        </div>
    );
}
