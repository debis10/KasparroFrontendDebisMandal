"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CURRENT_BRAND } from "@/data/audit-data";
import { BarChart3, Box, FileText, Home, Layers, Settings, Shield } from "lucide-react";

const NAV_ITEMS = [
    { label: "Dashboard", icon: Home, href: "/app/dashboard" },
    { label: "Audit Modules", icon: Shield, href: "/app/audit" },
    { label: "Architecture", icon: Layers, href: "/app/architecture" },
];

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 border-r border-white/5 bg-card/50 flex flex-col h-screen sticky top-0">
            <div className="p-6 border-b border-white/5">
                <Link href="/" className="flex items-center gap-2 mb-6">
                    <div className="size-6 rounded bg-primary/20 flex items-center justify-center">
                        <div className="size-3 rounded-sm bg-primary" />
                    </div>
                    <span className="font-bold tracking-tight">Kasparro</span>
                </Link>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">Current Brand</div>
                    <div className="font-medium truncate">{CURRENT_BRAND.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{CURRENT_BRAND.domain}</div>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                            )}
                        >
                            <item.icon className="size-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground w-full">
                    <Settings className="size-4" />
                    Settings
                </button>
            </div>
        </div>
    );
}
