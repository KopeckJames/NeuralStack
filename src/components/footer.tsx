import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, MapPin, ArrowRight } from "lucide-react";

const serviceLinks = [
    { name: "LegitScript & Compliance", href: "/legitscript" },
    { name: "Paid Media", href: "/services#paid-media" },
    { name: "AI Search Visibility", href: "/ai-search" },
    { name: "Performance Dashboards", href: "/services#dashboards" },
    { name: "Websites", href: "/services#websites" },
    { name: "Apps & Integrations", href: "/services#apps" },
];

const companyLinks = [
    { name: "Health & Medical", href: "/industries" },
    { name: "Client Work", href: "/portfolio" },
    { name: "Our Process", href: "/process" },
    { name: "About Us", href: "/about" },
    { name: "Resources", href: "/resources" },
    { name: "Blog", href: "/blog" },
];

const socials = [
    { name: "X (Twitter)", href: "#", icon: Twitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/neurstack", icon: Linkedin },
    { name: "GitHub", href: "https://github.com/kopeckjames", icon: Github },
];

export function Footer() {
    return (
        <footer className="relative z-10 bg-[#070A38] border-t border-white/10">
            <div className="container mx-auto px-4">
                {/* Main columns */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:gap-x-12">
                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-block mb-5">
                            <img
                                src="/logotrans.png"
                                alt="Neural Stack — compliance-first digital marketing agency"
                                className="h-12 w-auto"
                            />
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-6">
                            Compliance-first digital marketing for regulated health &amp; medical
                            brands. Paid ads, SEO, GBP, websites &amp; content — built to pass
                            policy review.
                        </p>
                        <div className="flex gap-3">
                            {socials.map((s) => (
                                <Link
                                    key={s.name}
                                    href={s.href}
                                    aria-label={`Neural Stack on ${s.name}`}
                                    {...(s.href.startsWith("http")
                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                        : {})}
                                    className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 hover:bg-primary/20 transition-colors"
                                >
                                    <s.icon className="w-4 h-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <nav aria-label="Services">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                            Services
                        </h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((l) => (
                                <li key={l.name}>
                                    <Link
                                        href={l.href}
                                        className="text-sm text-muted-foreground hover:text-white transition-colors"
                                    >
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Company */}
                    <nav aria-label="Company">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {companyLinks.map((l) => (
                                <li key={l.name}>
                                    <Link
                                        href={l.href}
                                        className="text-sm text-muted-foreground hover:text-white transition-colors"
                                    >
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact + CTA */}
                    <div className="col-span-2 lg:col-span-1">
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-5">
                            Get in Touch
                        </h4>
                        <ul className="space-y-4 mb-7">
                            <li>
                                <a
                                    href="mailto:James@neurstack.com"
                                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-white transition-colors group"
                                >
                                    <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                                        <Mail className="w-4 h-4 text-primary" />
                                    </span>
                                    James@neurstack.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-primary" />
                                </span>
                                Austin, TX — serving clients nationwide
                            </li>
                        </ul>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-secondary text-white text-sm font-semibold hover:bg-secondary/90 transition-colors group"
                        >
                            Book a Free Consultation
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Legal bar */}
                <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground/70">
                    <p>© {new Date().getFullYear()} Neural Stack. All rights reserved.</p>
                    <p>Compliance-first marketing for health &amp; medical brands.</p>
                </div>
            </div>
        </footer>
    );
}
