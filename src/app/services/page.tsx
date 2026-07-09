import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    CheckCircle2,
    ChevronRight,
    Megaphone,
    ShieldCheck,
    Search,
    MapPin,
    Laptop,
    Camera,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Services — Paid Ads, SEO, GBP, Web & Content",
    description:
        "Full-service digital marketing built for regulated industries: paid media, ad compliance, SEO, Google Business Profile management, websites, and in-person content creation.",
    alternates: { canonical: "/services" },
};

const services = [
    {
        title: "Paid Media & Advertising",
        description:
            "Full-funnel ad campaigns that pass review and drive real patients, bookings, and revenue.",
        features: [
            "Google Ads & Performance Max",
            "Meta (Facebook & Instagram) Ads",
            "Reddit, X, and Apple Search Ads",
            "ChatGPT / AI-native ad placements",
            "Amazon & retail media",
            "Conversion tracking & attribution",
        ],
        icon: Megaphone,
        color: "text-primary",
    },
    {
        title: "Ad Compliance & Policy",
        description:
            "Our signature specialty. We get you approved — and keep you live — in the categories that shut everyone else down.",
        features: [
            "Google & Meta health/medical certification",
            "LegitScript & pharmacy/telehealth review",
            "Medical weight loss, GLP-1 & peptide policy",
            "Injectable & aesthetics ad strategy",
            "Landing page & claims compliance audits",
            "Appeal & reinstatement management",
        ],
        icon: ShieldCheck,
        color: "text-secondary",
        featured: true,
    },
    {
        title: "Search Engine Optimization",
        description:
            "Own the searches your patients make — technical, local, and content SEO that compounds.",
        features: [
            "Technical SEO & Core Web Vitals",
            "Local SEO & map-pack rankings",
            "Content strategy & topical authority",
            "Medical & YMYL content that ranks",
            "Schema markup & rich results",
            "AI search / answer-engine visibility",
        ],
        icon: Search,
        color: "text-primary",
    },
    {
        title: "Google Business Profile",
        description:
            "The highest-intent real estate in local search — optimized, protected, and consistently updated.",
        features: [
            "Multi-location profile management",
            "Review generation & response",
            "Local post & offer scheduling",
            "Photo, service & product optimization",
            "Suspension prevention & reinstatement",
            "Local ranking & insights reporting",
        ],
        icon: MapPin,
        color: "text-primary",
    },
    {
        title: "Website Design & Development",
        description:
            "Fast, modern, conversion-focused sites — the same engineering stack this site is built on.",
        features: [
            "Custom Next.js sites & landing pages",
            "Conversion rate optimization (CRO)",
            "Booking, intake & lead-capture flows",
            "Accessibility & performance",
            "HIPAA-conscious builds",
            "Analytics & tracking setup",
        ],
        icon: Laptop,
        color: "text-accent",
    },
    {
        title: "Content Creation",
        description:
            "Everything the campaigns run on — including on-site, in-person shoots that make the difference.",
        features: [
            "In-person photo & video production",
            "Short-form & UGC-style social content",
            "Ad creative & A/B variations",
            "Organic social management",
            "Email & SMS campaigns",
            "AI-assisted content at scale",
        ],
        icon: Camera,
        color: "text-secondary",
    },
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
                    One Team. The Whole Funnel.
                </h1>
                <p className="text-xl text-muted-foreground">
                    From the first ad impression to the booked appointment, we own every step —
                    with a specialty in the regulated categories most agencies won&apos;t touch.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                {services.map((service) => (
                    <Card
                        key={service.title}
                        className={`glass transition-all flex flex-col ${service.featured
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
                        <CardContent className="flex-grow">
                            <ul className="space-y-3">
                                {service.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Packages / add-on note */}
            <div className="glass p-12 rounded-3xl border-primary/20 mb-16 max-w-4xl mx-auto text-center">
                <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">Packages</Badge>
                <h2 className="text-3xl font-bold mb-6">Built Around Your Goals</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Every engagement is scoped to what you actually need — a single service or a
                    full-funnel retainer. Packages can include{" "}
                    <strong className="text-foreground">in-person content creation days</strong>, where we
                    come on-site to shoot the photo and video your ads and social run on.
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
