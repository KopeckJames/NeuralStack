import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { posts, getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.description,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            title: post.title,
            description: post.description,
            type: "article",
            publishedTime: post.dateISO,
            url: `https://neurstack.com/blog/${post.slug}`,
        },
    };
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                headline: post.title,
                description: post.description,
                datePublished: post.dateISO,
                dateModified: post.dateISO,
                author: { "@type": "Organization", name: "Neural Stack", url: "https://neurstack.com" },
                publisher: { "@id": "https://neurstack.com/#organization" },
                mainEntityOfPage: `https://neurstack.com/blog/${post.slug}`,
                image: "https://neurstack.com/brain_still.png",
                articleSection: post.category,
                inLanguage: "en-US",
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://neurstack.com" },
                    { "@type": "ListItem", position: 2, name: "Blog", item: "https://neurstack.com/blog" },
                    { "@type": "ListItem", position: 3, name: post.title, item: `https://neurstack.com/blog/${post.slug}` },
                ],
            },
        ],
    };

    return (
        <article className="container mx-auto px-4 pt-32 pb-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="max-w-3xl mx-auto bg-background/75 backdrop-blur-md rounded-3xl border border-white/5 p-6 sm:p-10 md:p-14">
                {/* Header */}
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" /> All articles
                </Link>
                <Badge variant="secondary" className="mb-5">{post.category}</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
                <p className="text-lg text-muted-foreground mb-6">{post.description}</p>
                <div className="flex items-center gap-6 text-xs text-muted-foreground border-b border-white/10 pb-8 mb-10">
                    <span className="inline-flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                    <span>{post.author}</span>
                </div>

                {/* Body */}
                <div className="space-y-5">
                    <ReactMarkdown
                        components={{
                            h2: (props) => <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-4" {...props} />,
                            h3: (props) => <h3 className="text-xl font-bold mt-8 mb-3" {...props} />,
                            p: (props) => <p className="text-muted-foreground leading-relaxed" {...props} />,
                            ul: (props) => <ul className="space-y-2.5 my-4 list-disc pl-5 text-muted-foreground marker:text-primary" {...props} />,
                            li: (props) => <li className="leading-relaxed" {...props} />,
                            strong: (props) => <strong className="text-foreground font-semibold" {...props} />,
                            em: (props) => <em className="text-foreground/90" {...props} />,
                            a: ({ href, ...props }) => (
                                <Link href={href ?? "#"} className="text-primary underline underline-offset-4 hover:text-secondary transition-colors" {...props} />
                            ),
                            hr: () => <hr className="border-white/10 my-10" />,
                        }}
                    >
                        {post.content}
                    </ReactMarkdown>
                </div>

                {/* CTA */}
                <div className="glass p-10 rounded-3xl border-primary/20 text-center mt-16">
                    <h2 className="text-2xl font-bold mb-4">Want this handled for you?</h2>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        We run compliant campaigns, SEO, and Google Business Profiles for health &amp;
                        medical brands every day.
                    </p>
                    <Button size="lg" asChild>
                        <Link href="/contact">Book a Free Consultation</Link>
                    </Button>
                </div>
            </div>
        </article>
    );
}
