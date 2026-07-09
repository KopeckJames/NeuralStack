import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
    title: "Blog — Compliant Marketing for Health & Medical Brands",
    description:
        "Playbooks and policy guidance for advertising medical weight loss, peptides, injectables, and med spas — plus local SEO and Google Business Profile strategy.",
    alternates: { canonical: "/blog" },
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
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                        <Card className="glass h-full border-primary/10 hover:border-primary/40 transition-all flex flex-col">
                            <CardHeader className="space-y-4">
                                <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors leading-snug">
                                    {post.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow flex flex-col justify-between">
                                <p className="text-muted-foreground mb-6 line-clamp-3">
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
                                    <span className="inline-flex items-center text-sm font-semibold text-primary">
                                        Read article
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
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
