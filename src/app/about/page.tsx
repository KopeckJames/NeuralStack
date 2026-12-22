import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArtCard, type Motif } from "@/components/card-art";
import { ShieldCheck, Megaphone, Users, MapPin } from "lucide-react";

export const metadata: Metadata = {
    title: "About — A Compliance-First Marketing Team",
    description:
        "Neural Stack is a digital marketing agency built for regulated health & medical brands. We combine paid media, SEO, and content with a rare specialty: getting ads approved and kept live in the categories that shut everyone else down.",
    alternates: { canonical: "/about" },
};

export default function About() {
    return (
        <div className="pt-32 pb-24">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <Badge variant="outline" className="mb-6">Our Story</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-8">
                        We Grow the Brands Most Agencies Are Afraid Of.
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                Neural Stack started with a simple observation: the businesses that need great
                                marketing the most — medical weight loss clinics, med spas, peptide and
                                injectable providers — are the ones most agencies turn away, because one wrong
                                move gets an ad account banned.
                            </p>
                            <p>
                                We went the other direction. We learned the policies cold, and built an agency
                                around <strong className="text-foreground">compliant growth</strong>: paid ads,
                                SEO, Google Business Profiles, websites, and content, engineered to pass review
                                and actually convert.
                            </p>
                            <p>
                                The result is a full-funnel team that can build the site, run the campaigns, and
                                keep you live, with an engineering backbone and AI-assisted tooling that let us
                                move faster than a traditional shop.
                            </p>
                            <p>
                                Neural Stack is led by <strong className="text-foreground">James Kopeck</strong>, a
                                paid media strategist who also writes production code. That means the person
                                planning your campaign can also build the landing page, the tracking, the
                                dashboard and the app behind it. Before marketing, James spent years in fine wine
                                territory sales, which is where he learned that long client relationships are
                                built on doing what you said you would.
                            </p>
                        </div>
                        <div className="relative aspect-video md:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/10">
                            <img src="/about.jpeg" alt="Neural Stack" className="object-cover w-full h-full" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Advantages */}
            <section className="py-24 my-24 border-y border-white/10">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold mb-12">The Neural Stack Advantage</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 border-2 border-primary/20">
                                    <ShieldCheck className="w-10 h-10 text-secondary" />
                                </div>
                                <h3 className="font-bold mb-2">Compliance-First</h3>
                                <p className="text-sm text-muted-foreground">We know health &amp; medical ad policy cold — so your accounts stay live.</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 border-2 border-primary/20">
                                    <Megaphone className="w-10 h-10 text-primary" />
                                </div>
                                <h3 className="font-bold mb-2">Full-Funnel</h3>
                                <p className="text-sm text-muted-foreground">Site, SEO, GBP, content, and paid — one team, one accountable partner.</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 border-2 border-primary/20">
                                    <Users className="w-10 h-10 text-primary" />
                                </div>
                                <h3 className="font-bold mb-2">Real Partnership</h3>
                                <p className="text-sm text-muted-foreground">We measure ourselves on your booked appointments and revenue — not clicks.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Marketing Stack */}
            <section className="py-24 bg-primary/5">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-16">
                            <Badge variant="outline" className="mb-4">Our Toolkit</Badge>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Platforms We Run</h2>
                            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                                We&apos;re certified and fluent across the entire modern marketing stack — plus the
                                engineering tools that let us build and ship fast.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                {
                                    category: "Paid Ad Platforms",
                                    motif: "paid-media" as Motif,
                                    items: ["Meta Ads", "Google Ads", "Reddit Ads", "ChatGPT Ads", "Apple Ads"],
                                },
                                {
                                    category: "SEO & Local",
                                    motif: "listing" as Motif,
                                    items: ["AI Search (ChatGPT, Gemini)", "Google Search Console", "Google Business Profile", "Local SEO", "Schema / JSON-LD", "GA4"],
                                },
                                {
                                    category: "Content & Creative",
                                    motif: "pen" as Motif,
                                    items: ["Blogs & Patient Guides", "AI-Assisted Image & Video", "Ad Creative", "Email & SMS", "Social Management"],
                                },
                                {
                                    category: "Compliance",
                                    motif: "compliance" as Motif,
                                    items: ["Google Health Cert", "Meta Health & Wellness", "LegitScript", "Telehealth / Pharmacy Policy", "Claims Review"],
                                },
                                {
                                    category: "Web & Engineering",
                                    motif: "website" as Motif,
                                    items: ["Next.js", "React", "Vercel", "iOS (Swift)", "API Integrations", "Custom Dashboards", "AI Agents"],
                                },
                            ].map((group) => (
                                <ArtCard key={group.category} motif={group.motif} uid={`about-${group.motif}`}>
                                    <h3 className="text-lg font-bold mb-4 text-primary uppercase tracking-widest">{group.category}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((item) => (
                                            <Badge key={item} variant="secondary" className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                                                {item}
                                            </Badge>
                                        ))}
                                    </div>
                                </ArtCard>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 mt-24">
                <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
                    <div className="glass p-8 rounded-2xl border-primary/20 w-fit text-center">
                        <div className="flex flex-col items-center gap-6">
                            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
                                <img src="/me2.png" alt="James Kopeck, founder of Neural Stack" className="object-cover w-full h-full" />
                            </div>
                            <div>
                                <div className="flex items-center justify-center gap-4 mb-4">
                                    <MapPin className="text-primary w-6 h-6" />
                                    <h3 className="font-bold">Based in Austin, TX — Serving Clients Nationwide</h3>
                                </div>
                                <p className="italic text-muted-foreground max-w-md">
                                    &quot;Most agencies play it safe and leave the hardest, highest-value marketing on
                                    the table. We built Neural Stack to take it on — compliantly.&quot;
                                </p>
                            </div>
                        </div>
                    </div>
                    <Button size="lg" asChild>
                        <a href="/contact">Let&apos;s Grow Your Practice</a>
                    </Button>
                </div>
            </div>
        </div>
    );
}
