export interface AuditIssue {
    id: string;
    severity: "critical" | "warning" | "info";
    title: string;
    description: string;
}

export interface AuditRecommendation {
    id: string;
    title: string;
    action: string;
    impact: "high" | "medium" | "low";
}

export interface ActivityDataPoint {
    date: string;
    score: number;
}

export interface AuditModule {
    id: string;
    name: string;
    score: number;
    description: string;
    status: "success" | "warning" | "error";
    insights: string[];
    issues: AuditIssue[];
    recommendations: AuditRecommendation[];
    lastUpdated: string;
    activityHistory: ActivityDataPoint[];
}

export interface BrandProfile {
    id: string;
    name: string;
    domain: string;
    logoUrl?: string; // Optional
    aiVisibilityScore: number;
    trustScore: number;
    keywordCoverage: number; // Percentage
    lastAuditDate: string;
}

// MOCK DATA

export const CURRENT_BRAND: BrandProfile = {
    id: "brand_01",
    name: "Acme Corp",
    domain: "acmecorp.com",
    aiVisibilityScore: 78,
    trustScore: 85,
    keywordCoverage: 62,
    lastAuditDate: "2024-05-15T10:30:00Z",
};

// Helper function to generate realistic activity history
function generateActivityHistory(currentScore: number, days: number = 30): ActivityDataPoint[] {
    const history: ActivityDataPoint[] = [];
    const today = new Date("2024-05-15");

    // Generate a realistic trend with some variance
    const startScore = currentScore - Math.floor(Math.random() * 20) + 10;

    for (let i = days; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        // Calculate score with gradual trend and random variance
        const progress = (days - i) / days;
        const trendScore = startScore + (currentScore - startScore) * progress;
        const variance = (Math.random() - 0.5) * 8;
        const score = Math.max(0, Math.min(100, Math.round(trendScore + variance)));

        history.push({
            date: date.toISOString(),
            score
        });
    }

    return history;
}


export const AUDIT_MODULES: AuditModule[] = [
    {
        id: "mod_visibility",
        name: "AI Visibility",
        score: 78,
        description: "Measures how often your brand appears in AI-generated answers for relevant queries.",
        status: "warning",
        insights: [
            "Brand mentioned in 78% of relevant ChatGPT queries.",
            "Primary source is Crunchbase and LinkedIn.",
            "Missing from Claude's knowledge base for product specific features."
        ],
        issues: [
            { id: "iss_1", severity: "warning", title: "Low visibility on Claude", description: "Your brand is rarely cited in Anthropic's models." },
            { id: "iss_2", severity: "info", title: "Generic descriptions", description: "AI summarizations are generic, lacking specific USPs." }
        ],
        recommendations: [
            { id: "rec_1", title: "Update Wikipedia Citations", action: "Ensure key product features are cited in high-authority wikis.", impact: "high" },
            { id: "rec_2", title: "Publish Technical Whitepapers", action: "Deep content is needed for LLM training data inclusion.", impact: "medium" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(78)
    },
    {
        id: "mod_trust",
        name: "Trust & EEAT",
        score: 85,
        description: "Evaluates Experience, Expertise, Authoritativeness, and Trustworthiness signals.",
        status: "success",
        insights: [
            "Strong author profiles found for blog content.",
            "Backlink profile is healthy with high-repute domains."
        ],
        issues: [],
        recommendations: [
            { id: "rec_3", title: "Add External Reviews", action: "Integrate G2 or Capterra badges to footer.", impact: "low" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(85)
    },
    {
        id: "mod_keywords",
        name: "Keyword Coverage",
        score: 62,
        description: "Analysis of non-branded keywords where your brand is a recommended solution.",
        status: "warning",
        insights: [
            "Dominating 'enterprise solutions' queries.",
            "Weak presence in 'startups' and 'SMB' related queries."
        ],
        issues: [
            { id: "iss_3", severity: "critical", title: "Missed 'Best X' Lists", description: "Competitors appear in top 'Best Tools' lists where you are absent." }
        ],
        recommendations: [
            { id: "rec_4", title: "Create Comparison Pages", action: "Publish 'Us vs Competitor' pages to capture intent.", impact: "high" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(62)
    },
    {
        id: "mod_sentiment",
        name: "Sentiment Analysis",
        score: 92,
        description: "Analyzes the tone and sentiment of AI-generated mentions.",
        status: "success",
        insights: [
            "Overwhelmingly positive sentiment in generated text.",
            "Associated with 'reliable' and 'secure'."
        ],
        issues: [],
        recommendations: [],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(92)
    },
    {
        id: "mod_technical",
        name: "Technical Foundation",
        score: 45,
        description: "Checks for schema markup and data structuredness for AI crawlers.",
        status: "error",
        insights: [
            "Missing Organization schema on homepage.",
            "Robots.txt is blocking some AI user agents."
        ],
        issues: [
            { id: "iss_4", severity: "critical", title: "Block AI Bots", description: "GPTBot is currently disallowed in robots.txt." },
            { id: "iss_5", severity: "warning", title: "No JSON-LD", description: "Product pages lack structured data." }
        ],
        recommendations: [
            { id: "rec_5", title: "Allow GPTBot", action: "Update robots.txt to whitelist training bots.", impact: "high" },
            { id: "rec_6", title: "Implement Schema", action: "Add JSON-LD for Products and Organization.", impact: "high" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(45)
    },
    {
        id: "mod_context",
        name: "Contextual Relevance",
        score: 70,
        description: "How well the AI understands the context of your product offering.",
        status: "warning",
        insights: [
            "Often confused with a legacy tool due to similar naming.",
        ],
        issues: [
            { id: "iss_6", severity: "warning", title: "Entity Confusion", description: "LLMs confuse your brand with 'Acme Tools' hardware." }
        ],
        recommendations: [
            { id: "rec_7", title: "Disambiguation Campaign", action: "Clarify brand positioning in 'About' page and press releases.", impact: "medium" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(70)
    },
    {
        id: "mod_competitor",
        name: "Competitor Gap",
        score: 55,
        description: "Identify where competitors are winning in AI search.",
        status: "warning",
        insights: [
            "Competitor X is cited 2x more often.",
        ],
        issues: [
            { id: "iss_7", severity: "warning", title: "Feature Gap", description: "AI thinks Competitor X has 'Better Analytics'." }
        ],
        recommendations: [
            { id: "rec_8", title: "Highlight Analytics", action: "Create content specifically about your analytics features.", impact: "medium" }
        ],
        lastUpdated: "2024-05-15T10:30:00Z",
        activityHistory: generateActivityHistory(55)
    }
];
