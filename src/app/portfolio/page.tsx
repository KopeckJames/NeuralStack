import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Client Work — Health, Medical & Med Spa Marketing",
    description:
        "Compliant paid campaigns, SEO, GBP, websites, and content for medical, med spa, aesthetics, and specialty practices. See the brands we grow.",
    alternates: { canonical: "/portfolio" },
};

// NOTE: Result lines are intentionally qualitative. Swap in real, verified
// metrics per client where you have them (e.g. "cut cost-per-lead 42%").
const clients = [
    {
        name: "Victory Medical",
        category: "Medical Practice",
        image: null,
        gradient: "from-primary/30 to-secondary/20",
        tags: ["Paid Ads", "SEO", "Google Business Profile", "Compliance"],
        summary:
            "Full-funnel growth for a multi-service medical practice — compliant paid campaigns, local SEO, and profile management driving new-patient volume.",
    },
    {
        name: "Victory Med Spa",
        category: "Med Spa & Aesthetics",
        image: null,
        gradient: "from-secondary/30 to-primary/20",
        tags: ["Paid Social", "Local SEO", "In-Person Content", "GBP"],
        summary:
            "Local domination for a med spa — Google Business Profile optimization, paid social, and on-site content shoots turning treatments into booked appointments.",
    },
    {
        name: "Victory Rejuvenate",
        category: "Regenerative & Injectables",
        image: null,
        gradient: "from-primary/30 to-accent/20",
        tags: ["Injectables", "Peptides", "Ad Compliance", "Content"],
        summary:
            "Marketing for one of the toughest categories to advertise — compliant creative and funnels for injectable and regenerative treatments that stay live and convert.",
    },
    {
        name: "Victory Select",
        category: "Premium Health Membership",
        image: null,
        gradient: "from-secondary/30 to-accent/20",
        tags: ["Brand", "Paid Media", "Website", "Email"],
        summary:
            "Premium positioning and lead generation for a concierge-tier health brand — website, paid media, and lifecycle campaigns built for a discerning audience.",
    },
    {
        name: "Upper Extremity ATX",
        category: "Orthopedic Specialty",
        image: null,
        gradient: "from-primary/25 to-primary/10",
        tags: ["Local SEO", "Authority Content", "GBP", "Paid Search"],
        summary:
            "Local authority for a hand & upper-extremity specialty practice — SEO, Google Business Profile, and high-intent paid search driving qualified referrals.",
    },
    {
        name: "Velvet Water TX",
        category: "Luxury Home Services",
        image: "/velvet_screenshot.png",
        gradient: "from-accent/30 to-primary/20",
        tags: ["Website", "E-commerce", "Lead Capture", "Automation"],
        summary:
            "A high-performance digital showroom designed to capture luxury leads and streamline booking — conversion-focused build with automated lead workflows.",
    },
    {
        name: "Be Above Media",
        category: "Content & Production Partner",
        image: null,
        gradient: "from-secondary/25 to-primary/15",
        tags: ["Video", "Photo", "UGC", "Brand"],
        summary:
            "The production engine behind our in-person content days — professional photo and video that fuels ad creative and organic social across our client roster.",
    },
];

export default function Portfolio() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-20">
                <Badge variant="outline" className="mb-6">Client Work</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8 italic">Growth We&apos;re Proud Of.</h1>
                <p className="text-xl text-muted-foreground">
                    A look at the health, medical, and premium brands we help grow — compliantly,
                    and with a full-funnel approach.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {clients.map((client) => (
                    <Card
                        key={client.name}
                        className="overflow-hidden border-none glass hover:ring-1 ring-primary/40 transition-all h-full flex flex-col"
                    >
                        <div className="aspect-video relative overflow-hidden">
                            {client.image ? (
                                <img
                                    src={client.image}
                                    alt={client.name}
                                    className="object-cover w-full h-full"
                                />
                            ) : (
                                <div
                                    className={`w-full h-full bg-gradient-to-br ${client.gradient} flex items-center justify-center`}
                                >
                                    <span className="text-2xl font-bold tracking-tight text-white/90 px-6 text-center drop-shadow-lg">
                                        {client.name}
                                    </span>
                                </div>
                            )}
                        </div>
                        <CardContent className="p-6 flex-grow flex flex-col">
                            <p className="text-sm text-secondary font-semibold mb-2">{client.category}</p>
                            <h3 className="text-xl font-bold mb-3">{client.name}</h3>
                            <p className="text-muted-foreground text-sm mb-4 flex-grow">{client.summary}</p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {client.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-24 glass p-12 rounded-3xl text-center border-primary/20">
                <h2 className="text-3xl font-bold mb-6">Want results like these?</h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    Whether you&apos;re a clinic, med spa, or specialty practice, we&apos;ll build the full
                    funnel — and keep it compliant.
                </p>
                <Button size="lg" asChild>
                    <Link href="/contact">Start the Conversation</Link>
                </Button>
            </div>
        </div>
    );
}
