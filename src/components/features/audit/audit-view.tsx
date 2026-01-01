"use client";

import { useState, useEffect } from "react";
import { AUDIT_MODULES, type AuditModule } from "@/data/audit-data";
import { AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ModuleSidebar } from "./module-sidebar";
import { ModuleHeader } from "./module-header";
import { InsightsSection } from "./insights-section";
import { IssuesSection } from "./issues-section";
import { RecommendationsSection } from "./recommendations-section";
import { ActivityChart } from "./activity-chart";

export function AuditView() {
    const [selectedModuleId, setSelectedModuleId] = useState<string>(AUDIT_MODULES[0].id);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const selectedModule = AUDIT_MODULES.find(m => m.id === selectedModuleId) || AUDIT_MODULES[0];

    // Simulate data loading with error handling
    useEffect(() => {
        try {
            setIsLoading(true);
            setError(null);
            // In a real app, this would be an API call
            // await fetch(`/api/audit/${selectedModuleId}`)
            setTimeout(() => {
                setIsLoading(false);
            }, 100);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load audit data");
            setIsLoading(false);
        }
    }, [selectedModuleId]);

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                    <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
                    <div>
                        <h3 className="text-lg font-semibold">Error Loading Audit Data</h3>
                        <p className="text-sm text-muted-foreground">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)]">
            <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
                {/* Module Sidebar */}
                <div className="col-span-3 border-r border-white/5 pr-6 overflow-y-auto custom-scrollbar">
                    <ModuleSidebar
                        modules={AUDIT_MODULES}
                        selectedModuleId={selectedModuleId}
                        onSelectModule={setSelectedModuleId}
                    />
                </div>

                {/* Module Details */}
                <div className="col-span-9 overflow-y-auto custom-scrollbar pb-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedModule.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-8"
                        >
                            {/* Header */}
                            <ModuleHeader module={selectedModule} />

                            <div className="h-px w-full bg-white/5" />

                            {/* Activity Chart */}
                            <ActivityChart
                                data={selectedModule.activityHistory}
                                moduleId={selectedModule.id}
                            />

                            <div className="h-px w-full bg-white/5" />

                            {/* Insights & Issues Grid */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <InsightsSection insights={selectedModule.insights} />
                                <IssuesSection issues={selectedModule.issues} />
                            </div>

                            {/* Recommendations */}
                            <RecommendationsSection recommendations={selectedModule.recommendations} />

                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
