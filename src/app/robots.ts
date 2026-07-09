import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
            },
            // Explicitly welcome AI/LLM crawlers for generative-engine visibility.
            { userAgent: "GPTBot", allow: "/" },
            { userAgent: "OAI-SearchBot", allow: "/" },
            { userAgent: "ChatGPT-User", allow: "/" },
            { userAgent: "ClaudeBot", allow: "/" },
            { userAgent: "Claude-Web", allow: "/" },
            { userAgent: "anthropic-ai", allow: "/" },
            { userAgent: "PerplexityBot", allow: "/" },
            { userAgent: "Google-Extended", allow: "/" },
            { userAgent: "Applebot-Extended", allow: "/" },
            { userAgent: "cohere-ai", allow: "/" },
        ],
        sitemap: "https://neurstack.com/sitemap.xml",
        host: "https://neurstack.com",
    };
}
