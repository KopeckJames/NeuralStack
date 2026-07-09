import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, CheckSquare, ShieldCheck, ChevronRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Resources — Compliance Checklists & Marketing Playbooks",
    description:
        "Free guides for health & medical marketers: an ad compliance checklist, a med spa marketing playbook, and a Google Business Profile optimization guide.",
    alternates: { canonical: "/resources" },
};

const resources = [
    {
        title: "Health & Medical Ad Compliance Checklist",
        description: "The pre-launch checklist we run on every account — the claims, terms, and landing-page fixes that keep Google and Meta from banning you.",
        icon: ShieldCheck,
        action: "Get the Checklist",
        link: "/contact",
    },
    {
        title: "Med Spa Marketing Playbook",
        description: "Our full-funnel system for med spas — GBP, local SEO, paid social, and in-person content — mapped step by step.",
        icon: FileText,
        action: "Read the Playbook",
        link: "/contact",
    },
    {
        title: "Google Business Profile Optimization Guide",
        description: "A practical 30-point guide to ranking, protecting, and converting from the highest-intent listing in local search.",
        icon: CheckSquare,
        action: "Download PDF",
        link: "/contact",
    },
];

export default function Resources() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-24">
                <Badge variant="outline" className="mb-6">Resources</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8">Tools to Grow — Compliantly.</h1>
                <p className="text-xl text-muted-foreground">
                    Free checklists, playbooks, and guides for marketing regulated health &amp; medical brands.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {resources.map((resource) => (
                    <Card key={resource.title} className="glass border-primary/10 hover:ring-1 ring-primary/30 transition-all flex flex-col">
                        <CardContent className="p-8 flex flex-col items-center text-center flex-grow">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                                <resource.icon className="w-8 h-8 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4">{resource.title}</h2>
                            <p className="text-muted-foreground mb-8 flex-grow">
                                {resource.description}
                            </p>
                            <Button className="w-full group" asChild>
                                <Link href={resource.link}>
                                    {resource.action}
                                    {resource.action.includes("Download") ? (
                                        <Download className="ml-2 w-4 h-4" />
                                    ) : (
                                        <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    )}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="max-w-3xl mx-auto glass p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 border-primary/20">
                <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold mb-2">Need a custom strategy?</h3>
                    <p className="text-muted-foreground">Book a free 15-minute call and we&apos;ll map your fastest path to compliant growth.</p>
                </div>
                <Button variant="secondary" asChild>
                    <Link href="/contact">Book Time Now</Link>
                </Button>
            </div>
        </div>
    );
}
