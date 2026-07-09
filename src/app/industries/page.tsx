import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Syringe,
    Scale,
    Sparkles,
    Stethoscope,
    HeartPulse,
    ShieldCheck,
    CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Health & Medical Marketing — Compliant Ads for Regulated Care",
    description:
        "Compliant digital marketing for medical weight loss, peptides, injectables, med spas, and telehealth. We run approved paid campaigns on Google, Meta, Reddit & X in the categories that get everyone else banned.",
    alternates: { canonical: "/industries" },
};

const faqs = [
    {
        q: "Can you advertise GLP-1 and medical weight loss programs on Google and Meta?",
        a: "Yes — but only with the right certifications and policy-compliant creative. Google and Meta both restrict weight loss and prescription-related advertising, and most accounts get flagged for claims, restricted terms, or landing page issues. We handle certification, build compliant funnels, and have run approved medical weight loss campaigns on Google, Meta, and Reddit.",
    },
    {
        q: "Why do medical weight loss and peptide ad accounts keep getting banned?",
        a: "The most common causes are unapproved health claims, before/after imagery used incorrectly, restricted drug terms in ad copy, missing certifications (like LegitScript), and landing pages that don't match platform policy. Each platform has its own rulebook, and a violation on one campaign can take down the whole account.",
    },
    {
        q: "What is LegitScript certification and does my clinic need it?",
        a: "LegitScript is a third-party certification that Google and Meta require for many telehealth, pharmacy, and addiction-treatment advertisers, and for some weight-loss offers. If your offer involves prescriptions or telehealth prescribing, you likely need it before ads can run. We manage the application and keep you compliant after approval.",
    },
    {
        q: "Which ad platforms work best for med spas and aesthetics practices?",
        a: "Meta (Facebook and Instagram) is usually the volume driver for med spas, with Google Search capturing high-intent local demand and Google Business Profile converting map-pack searches. Reddit and X can be efficient supplemental channels. The right mix depends on your services, market, and margins — which is what we map in a free consultation.",
    },
    {
        q: "Do you handle Google Business Profile suspensions and reinstatements?",
        a: "Yes. We manage Google Business Profiles end-to-end — optimization, reviews, posts, and multi-location management — including suspension prevention and reinstatement when a profile gets taken down.",
    },
];

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
};

const verticals = [
    {
        title: "Medical Weight Loss",
        description:
            "GLP-1s, semaglutide, tirzepatide. We navigate the exact policy landmines — prescription claims, before/afters, restricted terms — that get weight-loss accounts suspended, and run campaigns that stay live and convert.",
        icon: Scale,
    },
    {
        title: "Peptides & Hormone Therapy",
        description:
            "One of the hardest categories to advertise anywhere. We build compliant funnels and creative that pass review across Google, Meta, and Reddit without triggering restricted-substance flags.",
        icon: HeartPulse,
    },
    {
        title: "Injectables & Aesthetics",
        description:
            "Botox, fillers, and injectable treatments. Compliant claims, proper disclaimers, and creative that markets results without violating cosmetic and health policy.",
        icon: Syringe,
    },
    {
        title: "Med Spas & Wellness",
        description:
            "Full-funnel growth for med spas — local SEO, Google Business Profile, paid social, and in-person content shoots that turn treatment rooms into a booked calendar.",
        icon: Sparkles,
    },
    {
        title: "Telehealth & Clinics",
        description:
            "Multi-location practices and virtual-first clinics. Scalable campaigns, HIPAA-conscious tracking, and profile management across every location you operate.",
        icon: Stethoscope,
    },
    {
        title: "Specialty & Surgical",
        description:
            "Orthopedic, hand & upper-extremity, and specialty practices. Authority-building content, local dominance, and referral-driving campaigns for higher-consideration care.",
        icon: ShieldCheck,
    },
];

const proof = [
    "Ran approved medical weight loss campaigns on Google, Meta & Reddit",
    "Live peptide & injectable advertising without account suspensions",
    "Google & Meta health/medical certification handled end-to-end",
    "LegitScript, pharmacy & telehealth policy navigation",
];

export default function Industries() {
    return (
        <div className="pt-32 pb-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            {/* Hero */}
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <Badge variant="outline" className="mb-6 border-secondary/40 text-secondary">
                        Our Specialty
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-8">
                        Marketing for the Care Others{" "}
                        <span className="text-secondary italic">Can&apos;t Advertise.</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Medical weight loss, peptides, injectables, and med spa treatments are among the
                        hardest categories to advertise online. Policies are strict, accounts get banned,
                        and most agencies simply won&apos;t take the work. We specialize in it.
                    </p>
                </div>
            </div>

            {/* Compliance proof band */}
            <section className="bg-primary/5 border-y border-white/10 py-12 mb-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {proof.map((item) => (
                            <div key={item} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                                <span className="text-sm md:text-base">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Verticals grid */}
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Categories We Know Cold</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Each of these comes with its own rulebook. We know every one — and we&apos;ve run
                            live, converting campaigns inside all of them.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                        {verticals.map((v) => (
                            <Card
                                key={v.title}
                                className="glass border-primary/10 hover:border-secondary/30 transition-all flex flex-col"
                            >
                                <CardContent className="pt-8">
                                    <div className="p-3 bg-secondary/10 w-fit rounded-xl mb-6">
                                        <v.icon className="w-8 h-8 text-secondary" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {v.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* FAQ — visible content backing the FAQPage schema */}
                    <div className="max-w-3xl mx-auto mb-24">
                        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-6">
                            {faqs.map((f) => (
                                <div key={f.q} className="glass p-7 rounded-2xl border-primary/10">
                                    <h3 className="text-lg font-bold mb-3">{f.q}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Why compliance-first */}
                    <div className="glass p-12 rounded-3xl border-secondary/20 max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6">Why Compliance-First Wins</h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                            A banned ad account isn&apos;t a setback — it&apos;s a shut-off valve on your entire
                            pipeline. We build every campaign to survive policy review from day one, so your
                            growth never depends on flying under the radar. That&apos;s the difference between a
                            campaign that scales and one that disappears overnight.
                        </p>
                        <Button size="lg" asChild>
                            <Link href="/contact">Talk to a Compliance-First Team</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
