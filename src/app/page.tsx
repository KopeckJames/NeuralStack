import Link from "next/link";
import { ArrowRight, ShieldCheck, Megaphone, Search, MapPin, Laptop, Camera, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrainScroll } from "@/components/brain-scroll";

const services = [
  { title: "Paid Media & Ads", desc: "Google, Meta, Reddit, X, Apple & AI ad platforms.", icon: Megaphone },
  { title: "Ad Compliance", desc: "Approved and kept live in regulated categories.", icon: ShieldCheck },
  { title: "SEO", desc: "Technical, local, and content SEO that compounds.", icon: Search },
  { title: "Google Business Profile", desc: "The highest-intent real estate in local search.", icon: MapPin },
  { title: "Web Design & Dev", desc: "Fast, modern, conversion-focused websites.", icon: Laptop },
  { title: "Content Creation", desc: "Social, UGC, and in-person photo & video.", icon: Camera },
];

const clients = ["Victory Medical", "Victory Med Spa", "Victory Rejuvenate", "Victory Select", "Upper Extremity ATX", "Velvet Water TX"];

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden min-h-[80vh] flex items-center">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 py-1 px-4 border-secondary/50 text-white backdrop-blur-sm bg-secondary/20">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              Compliance-First Digital Marketing
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white drop-shadow-2xl">
              Marketing for the Care <br />
              <span className="text-secondary italic">Others Can&apos;t Advertise.</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              We build the site, own the SEO, manage your Google Business Profiles, create the content,
              and run paid campaigns that pass policy review — with a specialty in medical weight loss,
              peptides, injectables, and med spa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 text-base group" asChild>
                <Link href="/contact">
                  Get a Free Consultation
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base glass text-white border-white/20" asChild>
                <Link href="/industries">Our Health &amp; Medical Specialty</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Client trust band */}
      <section className="container mx-auto px-4">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
          Trusted by health &amp; medical brands
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
          {clients.map((name) => (
            <span key={name} className="text-lg md:text-xl font-bold text-white/40 hover:text-white/70 transition-colors">
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Interactive Brain — scroll-driven */}
      <BrainScroll />

      {/* Services Brief */}
      <section className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">One Team. The Whole Funnel.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From the first ad impression to the booked appointment — every service under one roof,
              with an engineering backbone and AI-assisted speed.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card key={s.title} className="glass border-primary/10 hover:border-primary/30 transition-all group/card">
                <CardContent className="pt-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 border border-primary/20 group-hover/card:scale-110 transition-transform">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2 text-lg">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="h-12 px-8 text-lg glass group" asChild>
              <Link href="/services">
                Explore All Services
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Regulated verticals band */}
      <section className="py-20 border-y border-border/50 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">Our Specialty</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">We Win Where Others Get Banned</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              We&apos;ve run live, converting campaigns in the categories most agencies won&apos;t touch —
              across Google, Meta, and Reddit.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Medical Weight Loss", "GLP-1s", "Peptides", "Injectables", "Med Spa & Aesthetics", "Telehealth"].map((v) => (
                <span key={v} className="px-5 py-2.5 rounded-full glass border border-secondary/20 text-sm font-medium">
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Trust Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Built to Pass Review</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Compliance-First Advertising</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A banned ad account is a shut-off valve on your entire pipeline. We build every campaign
              to survive policy review from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass border-primary/5 hover:border-primary/20 transition-all duration-300">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                  <ShieldCheck className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Platform Policy Mastery</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Google &amp; Meta health/medical certification handled end-to-end.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>LegitScript, pharmacy &amp; telehealth policy navigation.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Appeals &amp; reinstatement when accounts get flagged.</span></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass border-primary/5 hover:border-primary/20 transition-all duration-300">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                  <CheckCircle2 className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Compliant Creative & Claims</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Ad copy and landing pages audited against restricted terms.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Before/after and results messaging done the right way.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Proper disclaimers for prescription &amp; injectable offers.</span></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass border-primary/5 hover:border-primary/20 transition-all duration-300">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                  <ShieldCheck className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">HIPAA-Conscious Data</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Privacy-safe conversion tracking &amp; attribution.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Careful handling of PHI across forms and pixels.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>Builds aligned with healthcare data expectations.</span></li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-dark-flow p-12 md:p-24 rounded-3xl text-center relative overflow-hidden border border-white/10 shadow-3xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Ready to fill your calendar?</h2>
            <p className="text-xl text-blue-100 mb-12">
              Tell us about your practice and we&apos;ll map the fastest path to compliant, profitable growth.
            </p>
            <Button size="lg" className="h-14 px-12 text-lg bg-secondary hover:bg-secondary/90 text-white" asChild>
              <Link href="/contact">Book a Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
