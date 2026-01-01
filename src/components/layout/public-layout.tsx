import Link from "next/link";
import { Button } from "@/components/ui/button"; // I'll create this later, but I can use a simpler version inline if needed or create the file now.
// Actually I should create the Button primitive first or just use standard HTML for now.
// I'll assume I'll create the Button shortly. 

export function PublicHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center">
                        <div className="size-4 rounded-sm bg-primary" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Kasparro</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/platform" className="hover:text-foreground transition-colors">Platform</Link>
                    <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/app/dashboard">
                        <button className="h-9 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                            Run Audit
                        </button>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export function PublicFooter() {
    return (
        <footer className="border-t border-white/5 bg-black/20 py-12">
            <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="size-6 rounded bg-primary/20 flex items-center justify-center">
                            <div className="size-3 rounded-sm bg-primary" />
                        </div>
                        <span className="font-bold">Kasparro</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        The AI-native SEO & Brand Intelligence platform for the next generation of search.
                    </p>
                </div>
                <div>
                    <h3 className="font-medium mb-4">Product</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/platform" className="hover:text-foreground">Platform</Link></li>
                        <li><Link href="/app/dashboard" className="hover:text-foreground">Dashboard</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-medium mb-4">Company</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/about" className="hover:text-foreground">About</Link></li>
                        <li><a href="#" className="hover:text-foreground">Careers</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-medium mb-4">Legal</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                        <li><a href="#" className="hover:text-foreground">Terms</a></li>
                    </ul>
                </div>
            </div>
            <div className="container mt-12 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
                © 2024 Kasparro AI Inc. All rights reserved.
            </div>
        </footer>
    );
}
