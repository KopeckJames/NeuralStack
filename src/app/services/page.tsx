import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    CheckCircle2,
    ChevronRight,
    Megaphone,
    Search,
    MapPin,
    Laptop,
    Camera,
    FileCheck,
    Sparkles,
    Gauge,
    Code,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Services — LegitScript, Paid Media, AI Search, Dashboards, Web & Apps",
    description:
        "Compliance-first growth for regulated businesses: LegitScript certification and ad compliance, paid media measured on revenue, AI search visibility, custom performance dashboards, Next.js websites, and custom apps and integrations.",
    alternates: { canonical: "/services" },
};

const services = [
    {
        id: "legitscript",
        title: "LegitScript & Ad Compliance",
        description:
            "Our signature specialty. We get you certified and approved, and keep you live, in the categories that shut everyone else down.",
        features: [
            "LegitScript readiness audit with a ranked gap report",
            "Application prep, submission and reviewer Q&A",
            "Google & Meta health and medical approvals",
            "Claims and landing page compliance reviews",
            "GLP-1, peptide, injectable and pharmacy policy",
            "Appeals and reinstatement when accounts get flagged",
        ],
        icon: FileCheck,
        color: "text-secondary",
        featured: true,
        href: "/legitscript",
    },
    {
        id: "paid-media",
        title: "Paid Media, Measured on Revenue",
        description:
            "Campaigns judged by booked consults, prescriptions filled and store sales, not clicks.",
        features: [
            "Meta (Facebook & Instagram) Ads",
            "Google Search & Performance Max",
            "Reddit Ads",
            "ChatGPT and Apple ad placements as they open",
            "Seasonal, community and in-store promotions",
            "Conversion tracking tied to real sales",
        ],
        icon: Megaphone,
        color: "text-primary",
    },
    {
        id: "ai-search",
        title: "AI Search Visibility",
        description:
            "Patients now ask ChatGPT and Gemini who to see. We make sure the answer is you.",
        features: [
            "AI answer audits for your top local searches",
            "Answer-ready service pages and FAQs",
            "Schema markup and llms.txt",
            "ChatGPT and Apple business listings, claimed and verified",
            "Directory and citation outreach",
            "Classic technical and local SEO",
        ],
        icon: Sparkles,
        color: "text-secondary",
        href: "/ai-search",
    },
    {
        id: "dashboards",
        title: "Custom Performance Dashboards",
        description:
            "Every number that matters in one live view, from ad click to prescription to register.",
        features: [
            "Meta, Google Ads, GA4 and Search Console in one place",
            "POS, offer and pharmacy fill data joined to spend",
            "QR code tracking for TV, print and in-store campaigns",
            "Owner and physician executive views",
            "Weekly and monthly reporting built in",
            "No per-seat reporting software to pay for",
        ],
        icon: Gauge,
        color: "text-primary",
    },
    {
        id: "websites",
        title: "Websites Built Like Software",
        description:
            "Fast, secure Next.js sites that change as fast as your marketing does.",
        features: [
            "Custom Next.js sites and landing pages on Vercel",
            "Booking, intake and lead capture flows",
            "Patient education libraries and blogs",
            "Same-day change requests",
            "Security monitoring and hacked-site cleanup",
            "Privacy-safe analytics and tracking",
        ],
        icon: Laptop,
        color: "text-accent",
    },
    {
        id: "apps",
        title: "Custom Apps & Integrations",
        description:
            "When off-the-shelf software doesn't fit, we build the tool, and connect it to the systems you already run.",
        features: [
            "Patient-facing iOS apps",
            "Pharmacy system and point-of-sale API integrations",
            "Custom CRMs and sales tools",
            "AI agents for ads, landing pages and intake",
            "Workflow automation",
            "HIPAA-conscious architecture",
        ],
        icon: Code,
        color: "text-secondary",
    },
];

const supporting = [
    { title: "Google Business Profile & Apple Business", icon: MapPin },
    { title: "Local SEO & Reviews", icon: Search },
    { title: "Content, Blogs & AI-Assisted Creative", icon: Camera },
];

const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Neural Stack Services",
    url: "https://neurstack.com/services",
    provider: { "@id": "https://neurstack.com/#organization" },
    itemListElement: services.map((s, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@id": "https://neurstack.com/#organization" },
            areaServed: { "@type": "Country", name: "United States" },
        },
    })),
};

export default function Services() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
            />
            <div className="max-w-4xl mx-auto text-center mb-20">
                <Badge variant="outline" className="mb-6">What We Do</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8">
                    Certified. Advertised. Found. Measured.
                </h1>
                <p className="text-xl text-muted-foreground">
                    Six services drawn from the work that delivered most for our clients, with a
                    specialty in the regulated categories most agencies won&apos;t touch.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                {services.map((service) => (
                    <Card
                        key={service.title}
                        id={service.id}
                        className={`scroll-mt-24 glass transition-all flex flex-col ${service.featured
                            ? "border-secondary/40 ring-1 ring-secondary/30"
                            : "border-primary/10 hover:border-primary/30"
                            }`}
                    >
                        <CardHeader>
                            <div className="flex items-center justify-between mb-6">
                                <div className="p-3 bg-primary/10 w-fit rounded-xl">
                                    <service.icon className={`w-8 h-8 ${service.color}`} />
                                </div>
                                {service.featured && (
                                    <Badge className="bg-secondary text-white">Specialty</Badge>
                                )}
                            </div>
                            <CardTitle className="text-2xl font-bold mb-3">{service.title}</CardTitle>
                            <p className="text-muted-foreground">{service.description}</p>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col">
                            <ul className="space-y-3">
                                {service.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            {service.href && (
                                <Link href={service.href} className="mt-6 text-primary font-bold inline-flex items-center group">
                                    Learn more{" "}
                                    <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Supporting services */}
            <div className="max-w-4xl mx-auto mb-24 text-center">
                <h2 className="text-2xl font-bold mb-6">Also Included When You Need Them</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {supporting.map((s) => (
                        <span key={s.title} className="px-5 py-2.5 rounded-full glass border border-primary/20 text-sm font-medium inline-flex items-center gap-2">
                            <s.icon className="w-4 h-4 text-primary" />
                            {s.title}
                        </span>
                    ))}
                </div>
            </div>

            {/* Packages / add-on note */}
            <div className="glass p-12 rounded-3xl border-primary/20 mb-16 max-w-4xl mx-auto text-center">
                <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">Packages</Badge>
                <h2 className="text-3xl font-bold mb-6">Built Around Your Goals</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Every engagement is scoped to what you actually need — a single service or a
                    full-funnel retainer, or a fixed-fee project like a LegitScript certification or a
                    custom dashboard. Every engagement starts with a{" "}
                    <strong className="text-foreground">free strategy call</strong> and a written scope.
                </p>
                <Link href="/contact" className="text-primary font-bold inline-flex items-center group">
                    Get a custom quote{" "}
                    <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="text-center">
                <Link href="/process" className="text-muted-foreground hover:text-primary font-medium inline-flex items-center group">
                    See how we work, step by step{" "}
                    <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
