import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileCheck, ClipboardList, MessagesSquare, ShieldCheck, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "LegitScript Certification Consulting — Readiness Audit to Approval",
    description:
        "LegitScript healthcare certification help for telehealth, pharmacies, med spas and wellness brands: readiness audit, gap report, application prep, and reviewer Q&A through a final decision. Austin, TX, serving clients nationwide.",
    alternates: { canonical: "/legitscript" },
};

const phases = [
    {
        icon: ClipboardList,
        title: "1. Readiness audit & gap report",
        points: [
            "Every domain, booking flow and app reviewed against LegitScript's healthcare standards",
            "Provider licensure by state, medical director and entity structure",
            "Pharmacy and supply chain, prescribing flow and patient relationship",
            "Claims, disclosures, privacy notice and refund policy",
            "A written gap report ranked by severity, with the fix for each item",
        ],
    },
    {
        icon: FileCheck,
        title: "2. Application prep & submission",
        points: [
            "Working session to walk through the gap report with your team",
            "Ready-to-paste policy and page language where you need it",
            "Application answers, provider and license roster, supporting documents",
            "Submitted through your LegitScript account after your final review",
        ],
    },
    {
        icon: MessagesSquare,
        title: "3. Reviewer Q&A through decision",
        points: [
            "We draft responses to every analyst question",
            "Fixes coordinated with your developers and clinical team",
            "Follow-through until LegitScript makes a decision",
            "Ongoing content reviews so new pages don't put certification at risk",
        ],
    },
];

const faqs = [
    {
        q: "Who needs LegitScript certification?",
        a: "Google, Meta and many payment processors require it for telehealth providers, online pharmacies, and some prescription, weight loss and addiction treatment offers. If you prescribe, dispense or advertise prescription products online, you likely need it before ads can run.",
    },
    {
        q: "What does LegitScript look at?",
        a: "Licensure of every provider where patients are located, a valid patient relationship before any prescription, licensed pharmacies and suppliers, truthful marketing claims, privacy and security practices, and transparency about who you are. Your live website is checked against what your application says.",
    },
    {
        q: "Why do applications get stuck?",
        a: "The usual causes are unsupported health claims, unclear entity structure or medical director, missing privacy and refund policies, questionnaire-only prescribing flows, and inconsistent business names across the site. Our audit finds these before the analyst does.",
    },
    {
        q: "Can you also run our ads once we're certified?",
        a: "Yes. Most clients keep us on for compliant Google and Meta campaigns, the landing pages they point to, and a dashboard that shows which ads turn into patients.",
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

export default function LegitScript() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <div className="max-w-4xl mx-auto text-center mb-20">
                <Badge variant="outline" className="mb-6 border-secondary/40 text-secondary">
                    <ShieldCheck className="w-3.5 h-3.5 mr-2" />
                    LegitScript Certification
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8">
                    From Readiness Audit <br />
                    <span className="text-secondary italic">to Approval.</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10">
                    We prepare telehealth companies, pharmacies, med spas and wellness brands for
                    LegitScript healthcare certification, then stay with you through every reviewer
                    question until you have a decision.
                </p>
                <Button size="lg" className="h-12 px-8 text-base group" asChild>
                    <Link href="/contact">
                        Get a Readiness Review
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 max-w-6xl mx-auto">
                {phases.map((p) => (
                    <Card key={p.title} className="glass border-primary/10 hover:border-primary/30 transition-all">
                        <CardContent className="pt-8">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 border border-primary/20">
                                <p.icon className="w-6 h-6 text-secondary" />
                            </div>
                            <h2 className="text-xl font-bold mb-4">{p.title}</h2>
                            <ul className="space-y-3">
                                {p.points.map((pt) => (
                                    <li key={pt} className="flex items-start gap-2 text-sm text-muted-foreground">
                                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="glass p-10 rounded-3xl border-primary/20 mb-24 max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Recent work</h2>
                <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span>Took a multi-state concierge telehealth platform through a full readiness audit, policy rewrites and analyst questions.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span>Keep a certified pharmacy&apos;s website compliant through weekly content and product changes.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span>Run approved health campaigns on Google and Meta for weight loss, peptide and injectable offers.</span>
                    </li>
                </ul>
            </div>

            <div className="max-w-3xl mx-auto mb-24">
                <h2 className="text-3xl font-bold mb-10 text-center">Common questions</h2>
                <div className="space-y-6">
                    {faqs.map((f) => (
                        <div key={f.q} className="glass rounded-2xl p-6 border border-white/10">
                            <h3 className="font-bold text-lg mb-2">{f.q}</h3>
                            <p className="text-muted-foreground">{f.a}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center">
                <h2 className="text-3xl font-bold mb-6">Find out what LegitScript will flag, before they do.</h2>
                <Button size="lg" asChild>
                    <Link href="/contact">Book a Free Call</Link>
                </Button>
            </div>
        </div>
    );
}
