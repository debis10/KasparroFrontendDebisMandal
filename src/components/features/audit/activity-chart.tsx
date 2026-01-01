"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface ActivityDataPoint {
    date: string;
    score: number;
}

interface ActivityChartProps {
    data: ActivityDataPoint[];
    moduleId: string;
}

export function ActivityChart({ data, moduleId }: ActivityChartProps) {
    if (data.length === 0) {
        return (
            <div className="p-8 text-center text-muted-foreground">
                No historical data available yet.
            </div>
        );
    }

    const maxScore = Math.max(...data.map(d => d.score));
    const minScore = Math.min(...data.map(d => d.score));
    const scoreRange = maxScore - minScore || 1;

    const firstScore = data[0].score;
    const lastScore = data[data.length - 1].score;
    const trend = lastScore - firstScore;
    const trendPercentage = ((trend / firstScore) * 100).toFixed(1);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">Score Trend (Last 30 Days)</h3>
                <div className={cn(
                    "flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full",
                    trend >= 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                )}>
                    {trend >= 0 ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
                    {trend >= 0 ? "+" : ""}{trendPercentage}%
                </div>
            </div>

            <div className="relative h-48 bg-card/30 rounded-lg border border-white/5 p-4">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-muted-foreground pr-2">
                    <span>{maxScore}</span>
                    <span>{Math.round((maxScore + minScore) / 2)}</span>
                    <span>{minScore}</span>
                </div>

                {/* Chart area */}
                <div className="ml-8 h-full relative">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-px bg-white/5" />
                        ))}
                    </div>

                    {/* Line chart */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id={`gradient-${moduleId}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="rgb(139, 92, 246)" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="rgb(139, 92, 246)" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Area fill */}
                        <path
                            d={generateAreaPath(data, minScore, scoreRange)}
                            fill={`url(#gradient-${moduleId})`}
                        />

                        {/* Line */}
                        <path
                            d={generateLinePath(data, minScore, scoreRange)}
                            fill="none"
                            stroke="rgb(139, 92, 246)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Data points */}
                        {data.map((point, i) => {
                            const x = (i / (data.length - 1)) * 100;
                            const y = 100 - ((point.score - minScore) / scoreRange) * 100;
                            return (
                                <circle
                                    key={i}
                                    cx={`${x}%`}
                                    cy={`${y}%`}
                                    r="3"
                                    fill="rgb(139, 92, 246)"
                                    className="hover:r-5 transition-all cursor-pointer"
                                >
                                    <title>{`${point.date}: ${point.score}`}</title>
                                </circle>
                            );
                        })}
                    </svg>
                </div>

                {/* X-axis labels */}
                <div className="absolute bottom-0 left-8 right-0 flex justify-between text-xs text-muted-foreground pt-2">
                    <span>{formatDate(data[0].date)}</span>
                    <span>{formatDate(data[Math.floor(data.length / 2)].date)}</span>
                    <span>{formatDate(data[data.length - 1].date)}</span>
                </div>
            </div>

            {/* Stats summary */}
            <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-card/30 rounded-lg border border-white/5">
                    <div className="text-xs text-muted-foreground">Current</div>
                    <div className="text-xl font-bold text-primary">{lastScore}</div>
                </div>
                <div className="p-3 bg-card/30 rounded-lg border border-white/5">
                    <div className="text-xs text-muted-foreground">Average</div>
                    <div className="text-xl font-bold">{Math.round(data.reduce((sum, d) => sum + d.score, 0) / data.length)}</div>
                </div>
                <div className="p-3 bg-card/30 rounded-lg border border-white/5">
                    <div className="text-xs text-muted-foreground">Peak</div>
                    <div className="text-xl font-bold text-emerald-500">{maxScore}</div>
                </div>
            </div>
        </div>
    );
}

function generateLinePath(data: ActivityDataPoint[], minScore: number, scoreRange: number): string {
    return data.map((point, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((point.score - minScore) / scoreRange) * 100;
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
}

function generateAreaPath(data: ActivityDataPoint[], minScore: number, scoreRange: number): string {
    const linePath = data.map((point, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((point.score - minScore) / scoreRange) * 100;
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return `${linePath} L 100 100 L 0 100 Z`;
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
