import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ArtCard, type Motif } from "@/components/card-art";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Client Work — Health, Medical & Med Spa Marketing",
    description:
        "Compliant paid campaigns, SEO, GBP, websites, and content for medical, med spa, aesthetics, and specialty practices. See the brands we grow.",
    alternates: { canonical: "/portfolio" },
};

// Client names are left out on purpose. Swap a card's name for the real brand
// only once that client has agreed to be named.
const clients: { name: string; category: string; motif: Motif; tags: string[]; summary: string }[] = [
    {
        name: "Multi-Location Pharmacy Group",
        motif: "pharmacy",
        category: "Pharmacy & Wellness Retail",
        tags: ["Meta Ads", "Dashboard", "iOS App", "AI Search", "Website"],
        summary:
            "Consult and seasonal Meta campaigns, a live dashboard joining ad spend with pharmacy fills and store sales, a patient iOS app wired into the pharmacy system, and a certification-safe website we update weekly.",
    },
    {
        name: "Multi-Brand Medical Group",
        motif: "medical-group",
        category: "Medical, Med Spa & Weight Loss",
        tags: ["Google Ads", "Meta Ads", "Websites", "Dashboard", "Security"],
        summary:
            "Agency of record across several brands: Google and Meta campaigns, rebuilt websites, a group performance dashboard, ChatGPT listing verification, and cleanup of a hacked site carrying injected spam pages.",
    },
    {
        name: "Concierge Telehealth Platform",
        motif: "telehealth",
        category: "Multi-State Telehealth",
        tags: ["LegitScript", "Compliance Audit", "Policy Rewrites"],
        summary:
            "A full LegitScript readiness audit across the website and apps, a ranked gap report, ready-to-paste privacy and policy language, and support through the reviewer's questions.",
    },
    {
        name: "Medical Practice Websites",
        motif: "website",
        category: "Web Builds & Care Plans",
        tags: ["Next.js", "Hosting", "Same-Day Changes"],
        summary:
            "Custom Next.js sites for independent practices, hosted and maintained by us, with change requests handled the same day.",
    },
];

export default function Portfolio() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-20">
                <Badge variant="outline" className="mb-6">Client Work</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8 italic">Growth We&apos;re Proud Of.</h1>
                <p className="text-xl text-muted-foreground">
                    A look at the work behind our 2026 results. We keep client names private
                    unless they&apos;ve asked to be featured.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {clients.map((client) => (
                    <ArtCard key={client.name} motif={client.motif} uid={`work-${client.motif}`}>
                        <p className="text-sm text-secondary font-semibold mb-2">{client.category}</p>
                        <h3 className="text-xl font-bold mb-3">{client.name}</h3>
                        <p className="text-muted-foreground text-sm mb-4 flex-grow">{client.summary}</p>
                        <div className="flex flex-wrap gap-2 mt-auto">
                            {client.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                            ))}
                        </div>
                    </ArtCard>
                ))}
            </div>

            <div className="mt-24 glass p-12 rounded-3xl text-center border-primary/20">
                <h2 className="text-3xl font-bold mb-6">Want results like these?</h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    Clinic, pharmacy, med spa or telehealth brand, we&apos;ll get you approved, advertised,
                    and measured on real revenue.
                </p>
                <Button size="lg" asChild>
                    <Link href="/contact">Start the Conversation</Link>
                </Button>
            </div>
        </div>
    );
}
