import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";

const BASE = "https://neurstack.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
        url: `${BASE}/blog/${p.slug}`,
        lastModified: new Date(p.dateISO),
        changeFrequency: "monthly",
        priority: 0.7,
    }));
    return [
        { url: `${BASE}/`, lastModified, changeFrequency: "weekly", priority: 1 },
        { url: `${BASE}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE}/legitscript`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE}/ai-search`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE}/industries`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE}/portfolio`, lastModified, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE}/process`, lastModified, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE}/blog`, lastModified, changeFrequency: "weekly", priority: 0.7 },
        { url: `${BASE}/resources`, lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: `${BASE}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
        ...postEntries,
    ];
}
