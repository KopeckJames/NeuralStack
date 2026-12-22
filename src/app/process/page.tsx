import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ArtCard, type Motif } from "@/components/card-art";
import { Search, ShieldCheck, PenTool, Rocket, TrendingUp, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
    title: "Our Process — How We Launch & Scale Compliant Campaigns",
    description:
        "A systematic, compliance-first approach to digital marketing: audit, policy review, strategy, build, launch, optimize, and scale — with transparent reporting at every step.",
    alternates: { canonical: "/process" },
};

const steps = [
    {
        title: "Audit & Discovery",
        description:
            "We dig into your goals, offers, funnel, and current marketing. What's working, what's leaking, and where the fastest wins are.",
        icon: Search,
        motif: "audit" as Motif,
    },
    {
        title: "Compliance Review",
        description:
            "Before a dollar is spent, we pressure-test your offers, claims, and landing pages against platform policy — so nothing gets flagged after launch.",
        icon: ShieldCheck,
        motif: "compliance" as Motif,
    },
    {
        title: "Strategy & Creative",
        description:
            "Channel plan, budgets, targeting, and the creative to match — including on-site content shoots when the campaign calls for it.",
        icon: PenTool,
        motif: "pen" as Motif,
    },
    {
        title: "Build & Launch",
        description:
            "Landing pages, tracking, and campaigns go live across the right platforms — Google, Meta, Reddit, X, and beyond — wired for clean attribution.",
        icon: Rocket,
        motif: "rocket" as Motif,
    },
    {
        title: "Optimize & Scale",
        description:
            "We read the data daily, cut what doesn't convert, and pour budget into what does — scaling spend only as the numbers earn it.",
        icon: TrendingUp,
        motif: "paid-media" as Motif,
    },
    {
        title: "Report & Refine",
        description:
            "Clear, no-fluff reporting tied to the metrics that matter: cost per lead, booked appointments, and revenue — not vanity numbers.",
        icon: BarChart3,
        motif: "report" as Motif,
    },
];

export default function Process() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-24">
                <Badge variant="outline" className="mb-6">Our Methodology</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8">
                    Compliance-First, Results-Obsessed.
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    A repeatable system that keeps your accounts safe and your pipeline full —
                    no guesswork, no getting shut down, no wasted spend.
                </p>
            </div>

            <div className="max-w-3xl mx-auto relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-border hidden md:block" />

                <div className="space-y-16">
                    {steps.map((step, index) => (
                        <div key={step.title} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            {/* Point */}
                            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-8 h-8 rounded-full bg-primary/20 border-border border flex items-center justify-center hidden md:flex z-10">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                            </div>

                            <div className="flex-1">
                                <ArtCard
                                    motif={step.motif}
                                    uid={`proc-${index}`}
                                    icon={step.icon}
                                    className={index % 2 === 0 ? "md:mr-12" : "md:ml-12"}
                                >
                                    <span className="text-secondary font-bold mb-2">Step 0{index + 1}</span>
                                    <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                                </ArtCard>
                            </div>
                            <div className="hidden md:block flex-1" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
