import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Sparkles, Search, FileText, MapPin, Link2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArtCard, type Motif } from "@/components/card-art";

export const metadata: Metadata = {
    title: "AI Search Visibility — Get Recommended by ChatGPT, Gemini & Google AI",
    description:
        "When patients ask ChatGPT, Gemini or Google's AI Overviews for a provider, be the answer. AI answer audits, answer-ready pages, schema, verified business listings and citation outreach for clinics, pharmacies and med spas.",
    alternates: { canonical: "/ai-search" },
};

const steps: { icon: typeof Search; motif: Motif; title: string; body: string }[] = [
    {
        icon: Search,
        motif: "ai-audit",
        title: "Audit the answers",
        body: "We ask ChatGPT, Gemini and Google AI the questions your customers ask, like “best peptide clinic in Austin”, and record who gets recommended and why.",
    },
    {
        icon: FileText,
        motif: "faq-page",
        title: "Build answer-ready pages",
        body: "Service pages and FAQs written to be quoted, with schema markup and an llms.txt file so AI systems understand exactly what you offer and where.",
    },
    {
        icon: MapPin,
        motif: "listing",
        title: "Claim every listing",
        body: "ChatGPT business listings, Apple Business, Google Business Profile and key directories claimed, verified and kept consistent.",
    },
    {
        icon: Link2,
        motif: "citations",
        title: "Earn the citations",
        body: "Outreach to the directories and publications AI assistants lean on, so independent sources back up your claims.",
    },
];

export default function AiSearch() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-20">
                <Badge variant="outline" className="mb-6 border-secondary/40 text-secondary">
                    <Sparkles className="w-3.5 h-3.5 mr-2" />
                    AI Search Visibility
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8">
                    Your Next Patient <br />
                    <span className="text-secondary italic">Asked an AI First.</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10">
                    More people now ask ChatGPT, Gemini and Google&apos;s AI Overviews who to see, instead
                    of scrolling search results. We make sure your business is the one they recommend.
                </p>
                <Button size="lg" className="h-12 px-8 text-base group" asChild>
                    <Link href="/contact">
                        Get a Free AI Visibility Check
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto">
                {steps.map((s) => (
                    <ArtCard key={s.title} motif={s.motif} uid={`ai-${s.motif}`} icon={s.icon}>
                        <h2 className="text-xl font-bold mb-3">{s.title}</h2>
                        <p className="text-muted-foreground">{s.body}</p>
                    </ArtCard>
                ))}
            </div>

            <div className="glass p-10 rounded-3xl border-primary/20 mb-24 max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Recent work</h2>
                <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span>Built a plan to move a multi-location pharmacy to the top AI answer for a high-value local search, with new pages and directory outreach.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span>Claimed and verified ChatGPT business listings for a medical group&apos;s brands.</span>
                    </li>
                </ul>
            </div>

            <div className="text-center">
                <h2 className="text-3xl font-bold mb-6">Find out what AI says about you today.</h2>
                <Button size="lg" asChild>
                    <Link href="/contact">Book a Free Call</Link>
                </Button>
            </div>
        </div>
    );
}
