import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Megaphone,
  Sparkles,
  CheckCircle2,
  Gauge,
  Laptop,
  Code,
  FileCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BrainScroll } from "@/components/brain-scroll";
import {
  ComplianceVisual,
  PaidMediaVisual,
  AiSearchVisual,
  DashboardVisual,
  WebsiteVisual,
  AppsVisual,
} from "@/components/service-visuals";

const services = [
  {
    title: "LegitScript & Ad Compliance",
    visual: ComplianceVisual,
    desc: "Readiness audits, application prep and reviewer Q&A, plus ad approvals that stay live.",
    icon: FileCheck,
    href: "/legitscript",
  },
  {
    title: "Paid Media, Measured on Revenue",
    visual: PaidMediaVisual,
    desc: "Meta and Google campaigns judged by booked consults, prescriptions and store sales.",
    icon: Megaphone,
    href: "/services#paid-media",
  },
  {
    title: "AI Search Visibility",
    visual: AiSearchVisual,
    desc: "Be the business ChatGPT, Gemini and Google AI recommend when patients ask.",
    icon: Sparkles,
    href: "/ai-search",
  },
  {
    title: "Custom Performance Dashboards",
    visual: DashboardVisual,
    desc: "Ads, analytics, POS and pharmacy data in one live view of what actually pays.",
    icon: Gauge,
    href: "/services#dashboards",
  },
  {
    title: "Websites Built Like Software",
    visual: WebsiteVisual,
    desc: "Fast Next.js sites and landing pages with same-day changes and security monitoring.",
    icon: Laptop,
    href: "/services#websites",
  },
  {
    title: "Custom Apps & Integrations",
    visual: AppsVisual,
    desc: "Patient apps, CRMs and AI tools wired into the systems you already run.",
    icon: Code,
    href: "/services#apps",
  },
];

const proof = [
  { stat: "20+", label: "production sites and web apps shipped and maintained" },
  { stat: "6", label: "healthcare brands under one agency-of-record agreement" },
  { stat: "1", label: "patient iOS app integrated with a pharmacy system" },
  { stat: "Live", label: "dashboards tying ad spend to fills and store sales" },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden min-h-[80vh] flex items-center">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 py-1 px-4 border-secondary/50 text-white backdrop-blur-sm bg-secondary/20">
              <ShieldCheck className="w-3.5 h-3.5 mr-2" />
              Compliance-First Growth for Regulated Businesses
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white drop-shadow-2xl">
              The Marketing Team <br />
              <span className="text-secondary italic">That Also Ships the Software.</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              We get health and medical brands certified, advertised, found in AI search, and
              measured on real revenue. Then we build the sites, dashboards and apps that tie it
              all together, so one accountable team owns the whole pipeline.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 text-base group" asChild>
                <Link href="/contact">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base glass text-white border-white/20" asChild>
                <Link href="/legitscript">Need LegitScript Certification?</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Proof band */}
      <section className="container mx-auto px-4">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
          Trusted by medical groups, pharmacies, med spas and telehealth brands
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {proof.map((p) => (
            <div key={p.label} className="glass rounded-2xl border border-white/10 p-6 text-center">
              <div className="text-4xl font-bold text-secondary mb-2">{p.stat}</div>
              <p className="text-sm text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Brain — scroll-driven */}
      <BrainScroll />

      {/* Services Brief */}
      <section className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">What We Do Best</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Six services, drawn from the work that moved the needle most for our clients this year.
              Take one, or let us run the whole stack.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link key={s.title} href={s.href} className="group/card block rounded-2xl p-px bg-gradient-to-br from-primary/40 via-white/5 to-secondary/40 hover:from-primary hover:to-secondary transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(233,30,99,0.55)]">
                <div className="h-full rounded-2xl overflow-hidden bg-[#0B0F47]/90 backdrop-blur-sm flex flex-col">
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-500 group-hover/card:scale-105">
                      <s.visual />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0F47] to-transparent" />
                  </div>
                  <div className="relative px-6 pb-7 -mt-7 flex-grow flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-lg shadow-secondary/30 ring-4 ring-[#0B0F47]">
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold mb-2 text-lg">{s.title}</h3>
                    <p className="text-sm text-muted-foreground flex-grow">{s.desc}</p>
                    <span className="mt-5 text-sm font-semibold text-secondary inline-flex items-center">
                      Learn more
                      <ArrowRight className="ml-1.5 w-4 h-4 group-hover/card:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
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

      {/* Why us band */}
      <section className="py-20 border-y border-border/50 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">Why Neural Stack</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">One Partner Instead of Four Vendors</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-3xl mx-auto">
              Most practices juggle an ad agency, a web developer, a compliance consultant and a
              reporting tool that never agree. We do all four, so when a campaign changes, the
              landing page, the tracking and the dashboard change with it, the same day.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                {
                  title: "Approved, then live",
                  body: "We know health ad policy and LegitScript standards, so campaigns launch without account bans.",
                },
                {
                  title: "Measured on revenue",
                  body: "We report booked consults, prescriptions filled and store sales, not clicks and impressions.",
                },
                {
                  title: "Built in-house",
                  body: "Sites, dashboards, apps and integrations are engineered by us, not outsourced and not templated.",
                },
              ].map((item) => (
                <div key={item.title} className="glass rounded-2xl p-6 border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-secondary mb-3" />
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialty verticals */}
      <section className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for the Categories Others Avoid</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Live, converting work in the categories most agencies won&apos;t touch.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Pharmacies & Compounding",
              "Medical Weight Loss",
              "Peptides",
              "Injectables & Aesthetics",
              "Med Spas",
              "Telehealth",
              "Concierge & Wellness",
            ].map((v) => (
              <span key={v} className="px-5 py-2.5 rounded-full glass border border-secondary/20 text-sm font-medium">
                {v}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/industries" className="text-primary font-bold inline-flex items-center group">
              Our health and medical specialty
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-dark-flow p-12 md:p-24 rounded-3xl text-center relative overflow-hidden border border-white/10 shadow-3xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Planning your 2027 growth?</h2>
            <p className="text-xl text-blue-100 mb-12">
              Tell us where you want to grow, and we&apos;ll map the fastest compliant path there,
              from certification to campaigns to the dashboard that proves it worked.
            </p>
            <Button size="lg" className="h-14 px-12 text-lg bg-secondary hover:bg-secondary/90 text-white" asChild>
              <Link href="/contact">Book a Free Strategy Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
