import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArtCard, type Motif } from "@/components/card-art";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
    title: "Blog — Compliant Marketing for Health & Medical Brands",
    description:
        "Playbooks and policy guidance for advertising medical weight loss, peptides, injectables, and med spas — plus local SEO and Google Business Profile strategy.",
    alternates: { canonical: "/blog" },
};

const postMotifs: Record<string, Motif> = {
    "glp1-ad-compliance": "scale",
    "med-spa-marketing-playbook": "spa",
    "google-business-profile-guide": "listing",
    "legitscript-certification-guide": "documents",
    "google-ads-healthcare-policy": "audit",
    "meta-health-wellness-ad-restrictions": "megaphone",
    "hipaa-compliant-ad-tracking": "lock",
    "telehealth-advertising-rules": "telehealth",
    "peptide-advertising-policy": "molecule",
    "injectables-aesthetics-ad-policy": "droplet",
    "before-after-photos-ad-policy": "photos",
    "reddit-ads-healthcare": "paid-media",
    "ad-account-suspended-healthcare": "alert",
};

export default function Blog() {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24">
            <div className="max-w-4xl mx-auto text-center mb-24">
                <Badge variant="outline" className="mb-6">The Playbook</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-8 italic">Compliant Growth Insights.</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    Policy playbooks and marketing strategy for regulated health &amp; medical brands.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {posts.map((post) => (
                    <ArtCard
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        motif={postMotifs[post.slug] ?? "report"}
                        uid={`blog-${post.slug}`}
                    >
                        <Badge variant="secondary" className="w-fit mb-4">{post.category}</Badge>
                        <h2 className="text-2xl font-bold group-hover/card:text-primary transition-colors leading-snug mb-4">
                            {post.title}
                        </h2>
                        <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
                            {post.description}
                        </p>
                        <div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-primary/10 mb-4">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-3 h-3" /> {post.date}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-3 h-3" /> {post.readTime}
                                </span>
                            </div>
                            <span className="inline-flex items-center text-sm font-semibold text-secondary">
                                Read article
                                <ArrowRight className="ml-2 w-4 h-4 group-hover/card:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    </ArtCard>
                ))}
            </div>

            <div className="glass p-12 rounded-3xl text-center border-primary/20">
                <h2 className="text-2xl font-bold mb-4">Have a question these don&apos;t answer?</h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Ask us directly — a free consultation usually answers more than an afternoon of reading.
                </p>
                <Button asChild>
                    <Link href="/contact">Book a Free Consultation</Link>
                </Button>
            </div>
        </div>
    );
}
