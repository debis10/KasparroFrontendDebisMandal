import { AuditView } from "@/components/features/audit/audit-view";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Audit Results | Kasparro",
};

export default function AuditPage() {
    return (
        <div className="p-8 h-full">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Audit Findings</h1>
                <p className="text-muted-foreground">Deep dive into your brand's AI performance.</p>
            </div>
            <AuditView />
        </div>
    );
}
