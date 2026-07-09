import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Blog — Compliant Marketing for Health & Medical Brands",
    description:
        "Playbooks and policy guidance for advertising medical weight loss, peptides, injectables, and med spas — plus local SEO and Google Business Profile strategy.",
    alternates: { canonical: "/blog" },
};

const posts = [
    {
        title: "How to Advertise GLP-1 & Medical Weight Loss Without Getting Banned",
        excerpt: "The exact policy landmines on Google and Meta — restricted terms, prescription claims, before/afters — and how to run compliant campaigns that stay live.",
        date: "Jul 1, 2026",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        slug: "glp1-ad-compliance"
    },
    {
        title: "Med Spa Marketing: The Full-Funnel Playbook",
        excerpt: "From Google Business Profile and local SEO to paid social and in-person content shoots — how med spas fill the calendar.",
        date: "Jun 22, 2026",
        author: "Neural Stack Team",
        category: "Med Spa",
        slug: "med-spa-marketing-playbook"
    },
    {
        title: "Google Business Profile: The Highest-ROI Real Estate in Local Search",
        excerpt: "Why GBP outperforms almost everything else for local practices — and how to optimize, protect, and rank it.",
        date: "Jun 10, 2026",
        author: "Neural Stack Team",
        category: "Local SEO",
        slug: "google-business-profile-guide"
    }
];

export default function Blog() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-24">
                <Badge variant="outline" className="mb-6">The Playbook</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8 italic">Compliant Growth Insights.</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    Policy playbooks and marketing strategy for regulated health &amp; medical brands.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {posts.map((post) => (
                    <div key={post.slug} className="group">
                        <Card className="glass h-full border-primary/10 hover:border-primary/40 transition-all flex flex-col">
                            <CardHeader className="space-y-4">
                                <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                                    {post.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow flex flex-col justify-between">
                                <p className="text-muted-foreground mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-primary/10">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-3 h-3" />
                                        {post.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <User className="w-3 h-3" />
                                        {post.author}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>

            <div className="glass p-12 rounded-3xl text-center border-primary/20">
                <h2 className="text-2xl font-bold mb-6">Want more insights?</h2>
                <Button variant="outline" asChild>
                    <a href="#">Subscribe to our Newsletter</a>
                </Button>
            </div>
        </div>
    );
}
