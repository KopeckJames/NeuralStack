export type Post = {
    slug: string;
    title: string;
    description: string;
    date: string; // display format
    dateISO: string; // for schema/metadata
    author: string;
    category: string;
    readTime: string;
    content: string; // markdown
};

export const posts: Post[] = [
    {
        slug: "glp1-ad-compliance",
        title: "How to Advertise GLP-1 & Medical Weight Loss Without Getting Banned",
        description:
            "Google and Meta restrict weight loss and prescription advertising heavily. Here's why medical weight loss ad accounts get banned — and the compliance-first playbook that keeps GLP-1 campaigns approved and live.",
        date: "Jul 1, 2026",
        dateISO: "2026-07-01",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "8 min read",
        content: `
GLP-1 medications changed the economics of medical weight loss almost overnight — and the advertising platforms responded by making this one of the most restricted categories on the internet. Clinics that try to market semaglutide or tirzepatide programs the way they'd market any other service usually meet the same fate: disapproved ads, then a restricted account, then a permanent ban that takes their whole pipeline down with it.

It doesn't have to go that way. We've run approved medical weight loss campaigns on Google, Meta, and Reddit. The difference isn't luck — it's treating compliance as the *first* step of campaign design instead of an afterthought.

## Why weight loss ads get flagged

Every major platform treats weight loss as a sensitive category, and prescription medication as a restricted one. Combine the two and you inherit both rulebooks at once. The most common triggers we see:

- **Prescription drug terms in ad copy.** Naming specific medications in ads generally requires pharmaceutical certification the average clinic doesn't have. Even close variations and misspellings get caught.
- **Outcome claims.** "Lose 20 pounds in a month" is an explicit policy violation on both Google and Meta — any promised amount or timeframe is. So are implied guarantees.
- **Before/after imagery used incorrectly.** Meta in particular restricts imagery that promotes negative body image or idealized results. Before/afters aren't automatically banned, but the way most clinics use them is.
- **Landing pages that don't match the rules.** Your ad can be perfectly compliant and still get disapproved because the *page it points to* makes claims the platform prohibits. Platforms crawl your landing page, not just your ad.
- **Missing certification.** Telehealth prescribing and pharmacy-adjacent offers frequently require LegitScript certification (or the platform's equivalent healthcare verification) before ads are eligible to run at all.

## The compliance-first playbook

### 1. Get certified before you spend

If your offer involves prescribing — including telehealth GLP-1 programs — start the LegitScript or platform healthcare certification process first. It takes time, it has real requirements, and no amount of clever copy substitutes for it. Running uncertified "just to test" is how accounts earn permanent flags that follow the business.

### 2. Audit your claims, then your landing pages

Strip outcome promises, timeframes, and drug names from ads. Then apply the same standard to every page your ads touch: headlines, testimonials, FAQ answers, image captions. Testimonials with specific numbers are still outcome claims in the platform's eyes.

What *does* work: describing the program, the medical supervision, the process, and the category ("medically supervised weight loss program") rather than the outcome.

### 3. Design creative for the strictest reviewer

Assume a cautious automated reviewer plus a human appeal reviewer. Avoid body-focused zoom imagery, scales, and measuring tape — Meta's body-image rules catch these constantly. Lifestyle, clinical-professional, and provider-forward creative reviews far more reliably and, in our experience, often converts better because it signals legitimacy.

### 4. Keep prohibited targeting off the table

Weight loss offers can't be targeted at minors, and platforms restrict how personalized health targeting can get. Broad targeting with strong creative has outperformed narrow "interest-stacked" health targeting for years anyway — lean into it.

### 5. Have an appeals process ready

Even compliant campaigns get false-positive disapprovals in this category. The difference between a hiccup and a catastrophe is how you respond: appeal with documentation, never repeatedly resubmit the same rejected ad (that pattern escalates to account-level action), and keep a clean history so a human reviewer sees a compliant advertiser, not a repeat offender.

## What this looks like in practice

A compliant GLP-1 funnel usually ends up with: certified account → category-level ad copy with no drug names or outcome claims → professional creative → a landing page that educates and routes to a consultation → tracking that respects health-data rules. It's more constrained than marketing a gym. It also has far less competition *precisely because* most advertisers can't stay live.

That's the quiet advantage of compliance-first advertising: the clinics that master it operate in a market their competitors keep getting ejected from.

---

*Neural Stack runs compliant paid campaigns for medical weight loss, peptide, and injectable providers on Google, Meta, and Reddit. If your account has been flagged — or you want to avoid ever finding out what that's like — [book a free consultation](/contact).*
`,
    },
    {
        slug: "med-spa-marketing-playbook",
        title: "Med Spa Marketing: The Full-Funnel Playbook",
        description:
            "How med spas actually fill the calendar: Google Business Profile, local SEO, compliant paid social, in-person content, and retention — the complete full-funnel system explained.",
        date: "Jun 22, 2026",
        dateISO: "2026-06-22",
        author: "Neural Stack Team",
        category: "Med Spa",
        readTime: "9 min read",
        content: `
Most med spas market in fragments: some boosted Instagram posts here, a Groupon experiment there, a website that hasn't changed since opening. The spas that dominate their market run a *system* — every channel feeding the next, from the first time someone searches "botox near me" to the tenth visit of a loyal member.

Here's the full-funnel playbook we run, in the order that matters.

## 1. Google Business Profile: the highest-intent real estate you own

When someone searches for a treatment plus a location, the map pack gets the click before your website does. Your GBP is not a listing to set and forget — it's your most valuable conversion surface.

The essentials that actually move ranking and bookings:

- **Complete every field**, especially services with descriptions and pricing ranges where appropriate.
- **Photos, constantly.** Real photos of your space, team, and treatment rooms dramatically outperform stock. Profiles with steady photo activity signal a living business.
- **Reviews as an operation, not an accident.** A repeatable ask — at checkout, by text, post-visit — plus responses to every review, positive and negative. Volume, recency, and keywords in reviews all influence local ranking.
- **Weekly posts and offers.** Few med spas do this; the ones that do stand out in the pack.

One caution: aggressive review-gating and incentivized reviews violate Google's rules and are a common cause of profile suspensions. Suspensions in this category are painful to reverse — prevention beats reinstatement.

## 2. Local SEO: own the searches that print money

The keywords that fill med spa calendars are local and specific: treatment + city, treatment + "near me", "best [treatment] in [city]". Winning them takes:

- **A page per treatment.** One well-built page for each core service — not a single "services" page listing everything. Each page answers what the treatment is, who it's for, what a visit looks like, and what it costs (or how pricing works).
- **Local signals.** Consistent name/address/phone everywhere, embedded map, city-specific copy, and schema markup so search engines understand exactly what and where you are.
- **Content that answers real questions.** "How long does filler last?" "What's the difference between Botox and Dysport?" Every genuine answer is a page that can rank — and a page an AI assistant can cite when someone asks it the same question.

## 3. Paid social: compliant creative that books appointments

Meta is usually the med spa volume channel, and it's also where health-adjacent creative gets flagged. The rules from our compliance playbook apply: no outcome promises, careful with before/afters, nothing that leans on body-image pressure.

What works instead — and works well:

- **Provider-forward video.** The injector talking through a treatment builds more trust than any graphic.
- **Process content.** Short clips of what a visit actually looks like remove fear, which is the real conversion barrier in aesthetics.
- **Offer structure over discount depth.** "New patient consultation" or a bundled first-visit experience converts without training your market to wait for discounts.

Send paid traffic to dedicated landing pages with one action (book/consult), not to your homepage.

## 4. Content: the fuel everything else burns

Every channel above starves without fresh creative. This is why we build **in-person content days** into our packages: a few hours on-site produces weeks of material — treatment-room b-roll, provider intros, patient-education clips, photos for GBP and ads.

The spas that struggle usually aren't short on marketing ideas. They're short on *assets*. Fix the asset pipeline and every channel improves simultaneously.

## 5. Retention: the profit is in visit two through ten

Aesthetics is a repeat-purchase business — most treatments literally wear off on a schedule. That schedule is your retention calendar:

- **Treatment-timed reminders** (email/SMS) when results typically fade.
- **Memberships** that smooth revenue and lock in loyalty.
- **Cross-treatment journeys** — the tox patient who's never tried a facial, the facial regular who asks about filler.

New-patient acquisition gets all the attention, but lifetime value is where a med spa becomes a business worth owning.

## The order of operations

If you're starting from fragments: fix GBP first (fastest payback), then landing pages and local SEO, then paid social once there's somewhere compliant and convincing to send the traffic, with content days feeding all of it. Skipping ahead — usually straight to ads — is how budgets get burned on traffic that lands on pages that don't convert.

---

*Neural Stack builds full-funnel growth systems for med spas and aesthetics practices — GBP, SEO, compliant paid campaigns, and on-site content creation. [Book a free consultation](/contact) and we'll map your fastest wins.*
`,
    },
    {
        slug: "google-business-profile-guide",
        title: "Google Business Profile: The Highest-ROI Real Estate in Local Search",
        description:
            "For local practices, the Google map pack converts better than almost anything else in marketing. How to optimize, protect, and rank your Google Business Profile — and avoid the suspensions that take practices offline.",
        date: "Jun 10, 2026",
        dateISO: "2026-06-10",
        author: "Neural Stack Team",
        category: "Local SEO",
        readTime: "7 min read",
        content: `
Ask a local practice where their best patients come from and the honest answer is usually some version of "they Googled us." What most owners don't realize is *where* in Google that decision happens: overwhelmingly in the map pack — the three local listings with stars, photos, and a call button that appear before any website result.

That's your Google Business Profile. It's free, it converts at a higher intent than nearly any channel you can buy, and most practices leave it half-configured for years.

## Why GBP outperforms almost everything

A map-pack searcher has already decided *what* they want — they're deciding *who*. Star rating, photo quality, review recency, and the ability to call or book in one tap collapse the entire consideration funnel into a single screen. Your website persuades; your GBP gets chosen.

Google's local ranking comes down to three factors: **relevance** (does your profile clearly match the search?), **distance**, and **prominence** (reviews, activity, reputation). You can't move your address, but relevance and prominence are fully in your control.

## The optimization checklist

**Relevance:**

- Choose the most specific **primary category** available, and add every legitimate secondary category.
- Build out **services** individually with descriptions — these map directly to searches.
- Write a **description** that says what you do, where, and for whom in plain language.

**Prominence:**

- **Reviews on a system.** Recency beats totals: a steady stream of weekly reviews outranks a big pile from two years ago. Ask every satisfied patient the same way, every time, and respond to everything — responses are visible trust signals and engagement signals.
- **Photos with a pulse.** Upload real, current photos regularly: team, space, exterior (people check what the building looks like before visiting).
- **Posts and offers weekly.** Low effort, rarely done, visibly differentiating.

**Conversion:**

- Enable **booking links**, keep hours ruthlessly accurate (holiday hours included), and answer the **Q&A** section yourself before strangers do.
- Seed the Q&A with your real most-common questions — you can post and answer them, and it's both allowed and smart.

## Multi-location practices: consistency is the game

Each location needs its own profile with its own reviews, photos, and posts — not a duplicated template. NAP (name, address, phone) must match exactly across your website, directories, and profiles; inconsistency quietly erodes ranking. A location page on your website for each profile, interlinked both ways, ties the whole structure together.

## Suspensions: the risk nobody plans for

GBP suspensions hit health and wellness businesses disproportionately, and they usually arrive at the worst time — after you've built the profile into your top acquisition channel. Common triggers:

- Editing core business information (name, address, category) in ways that look suspicious to Google's filters
- Keyword-stuffing the business name ("Smith Dermatology | Botox | Fillers | Med Spa" is a violation, however tempting)
- Incentivized or gated reviews
- Address problems: virtual offices, co-working addresses, or service-area misconfiguration

Prevention is straightforward: make changes gradually, keep the business name exactly your real name, run reviews clean, and document everything (licenses, utility bills, signage photos) so that if a suspension does hit, your reinstatement case is ready to file immediately instead of assembled in a panic.

## What "managed" actually means

A managed profile isn't one that got optimized once — it's one with a weekly heartbeat: new photos, a post, review responses, Q&A upkeep, and monthly reporting on calls, direction requests, and booking clicks so you can see the profile working. That rhythm is exactly what Google's prominence signals reward, and it compounds. Six months of consistent activity routinely beats competitors who've simply existed longer.

---

*Neural Stack manages Google Business Profiles for medical practices, med spas, and multi-location clinics — optimization, reviews, posting, suspension prevention, and reinstatement. [Book a free consultation](/contact) to get your profile audited.*
`,
    },
    {
        slug: "legitscript-certification-guide",
        title: "LegitScript Certification: A Step-by-Step Guide for Telehealth & Weight Loss Brands",
        description:
            "Google and Meta require LegitScript certification for many telehealth, pharmacy, and weight loss advertisers. What it is, who needs it, what it costs in time and effort, and how to get through the process without stalling your launch.",
        date: "Jun 3, 2026",
        dateISO: "2026-06-03",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "7 min read",
        content: `
If your business prescribes, dispenses, or facilitates access to medication — including telehealth GLP-1 programs — there's a good chance you can't run ads on Google or Meta at all until a third party called LegitScript says you're legitimate. Most founders discover this *after* their first disapproved campaign, which is the most expensive possible time to learn it.

## What LegitScript actually is

LegitScript is an independent certification and monitoring company that verifies healthcare businesses operate legally: proper licensure, legitimate prescribing practices, transparent business information, and compliant marketing. Google and Meta both lean on LegitScript certification as a gate for categories they don't want to police themselves — online pharmacies, telehealth prescribers, and addiction treatment providers most prominently.

No certification, no ads. It's that binary in the covered categories.

## Who needs it

The categories most relevant to our clients:

- **Telehealth companies** that prescribe medication remotely — including medical weight loss programs prescribing GLP-1s
- **Online pharmacies** and businesses that dispense or ship medication
- **Addiction treatment** providers and facilities
- Some **weight management** offers, depending on how medication figures into the program

A brick-and-mortar clinic that only prescribes in-person during visits often doesn't need it — but the moment prescribing moves online or medication becomes central to your advertised offer, assume you do until verified otherwise.

## What the process involves

Expect a real audit, not a form. LegitScript reviews:

1. **Licensure** — medical licenses for prescribers, pharmacy licenses where relevant, in every state you operate
2. **Your prescribing model** — how consultations work, who prescribes, how patient relationships are established
3. **Your website** — accurate business information, physical address, privacy policy, and claims that match what you're licensed to do
4. **Ownership transparency** — who actually owns and operates the business

Timelines vary with your preparedness and their queue — weeks, not days. The single biggest accelerator is having documentation organized *before* you apply: licenses, policies, corporate documents, and a website that already says what it should.

## The mistakes that stall applications

- Applying with a website that makes outcome claims your compliance review would have caught ([our GLP-1 advertising guide](/blog/glp1-ad-compliance) covers what those look like)
- Mismatches between the legal entity applying and the brand advertising
- Missing state licenses for states you market into
- Treating it as one-and-done — certification is monitored and can be revoked, and your platform ad access goes with it

## After certification

Certification gets you *eligible*, not approved. You still apply the certification inside Google Ads and Meta, and every ad still passes normal policy review. Think of it as three layers: LegitScript verifies the business, the platform verifies the account, policy review verifies each ad. We've watched advertisers clear the first layer and then burn their account on the third.

The upside of all this friction: every hoop is a competitor who gave up. Certified categories consistently show weaker competition than their demand justifies — which is exactly where compliant advertisers win.

---

*Neural Stack manages LegitScript applications and certified ad launches for telehealth and medical weight loss brands. [Book a free consultation](/contact) before you apply — it's much easier to do this right the first time.*
`,
    },
    {
        slug: "google-ads-healthcare-policy",
        title: "Google Ads Healthcare Policy, Explained for Clinics",
        description:
            "Google's healthcare advertising rules span restricted drug terms, certification requirements, and personalized-ads limits. A plain-English map of what clinics can and can't do in Google Ads.",
        date: "May 27, 2026",
        dateISO: "2026-05-27",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "8 min read",
        content: `
Google's healthcare policy isn't one policy — it's a stack of them, and clinics usually run into three layers at once: what you can *say*, what you must be *certified* for, and how you're allowed to *target*. Untangling which layer triggered a disapproval is half the job of fixing it.

## Layer 1: What you can say

Google restricts prescription drug terms in ad copy and keywords for advertisers who aren't certified pharmaceutical companies. That includes brand names and, in many cases, the generic terms your patients actually search. The practical consequences:

- **Ad copy** should describe the service and category — "medically supervised weight loss," "hormone therapy consultation" — not the medication.
- **Keywords** are subtler. You can often *bid* on searches containing drug terms while your ad copy stays clean, but policy enforcement here shifts, and aggressive keyword use invites review. Structure matters.
- **Landing pages count.** Google crawls the destination. A compliant ad pointing to a page full of drug claims earns the same disapproval as a non-compliant ad.

Superlatives and guarantees ("best results," "guaranteed weight loss") violate misrepresentation policy on top of healthcare policy. Boring copy is compliant copy — and specific, honest copy still converts.

## Layer 2: What you must be certified for

Certain categories require certification before ads run at all: online pharmacies, telehealth prescribers, and addiction treatment most notably — usually via [LegitScript](/blog/legitscript-certification-guide). Speculative "test campaigns" in these categories don't slide through; they accumulate flags on the account that persist after you're certified.

## Layer 3: How you can target

Google's personalized advertising policy treats health as a sensitive category. You cannot build remarketing lists from health conditions or target ads based on inferred health status. In practice for clinics:

- **Remarketing lists built from site visitors of condition-specific pages** are where most violations happen — often unintentionally, because an agency set up "standard" remarketing without thinking about what the audience membership reveals.
- **Search campaigns** are the safest structure: you're responding to a query someone typed, not profiling them.
- **Performance Max and broad automation** need guardrails in health — automated asset generation can drift into claims you'd never write yourself.

## What enforcement actually looks like

Disapprovals arrive per-ad, but patterns escalate: repeated resubmission of rejected creative, circumvention attempts (misspelled drug names are detected and treated as evasion), or accumulating flags can escalate to account suspension — and Google suspends *accounts*, not campaigns. Our [reinstatement playbook](/blog/ad-account-suspended-healthcare) covers recovery, but the honest summary is that prevention costs a fraction of a cure.

## The clinic-safe structure

What we run for most medical clients: search-first campaigns on service-category keywords, clean ad copy, certified where required, landing pages audited to the same standard as ads, conversion tracking configured to avoid health-data leakage (see our [HIPAA tracking guide](/blog/hipaa-compliant-ad-tracking)), and automation used with tight creative control. It's not exotic. It's disciplined — and discipline is what keeps the channel alive long enough to compound.

---

*Neural Stack runs certified, policy-compliant Google Ads for clinics, med spas, and telehealth brands. [Book a free consultation](/contact) for a campaign and account-risk audit.*
`,
    },
    {
        slug: "meta-health-wellness-ad-restrictions",
        title: "Meta's Health & Wellness Ad Restrictions: What Changed and How to Adapt",
        description:
            "Meta now classifies health and wellness advertisers and restricts what their pixels can share and optimize against. What the data restrictions mean for clinics and med spas — and the campaign structures that still work.",
        date: "May 20, 2026",
        dateISO: "2026-05-20",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "7 min read",
        content: `
For years, the Meta playbook for clinics was simple: install the pixel, track purchases and bookings, let the algorithm optimize toward conversions. Then Meta began classifying health and wellness advertisers into restricted data categories — and for many practices, the lower-funnel events that playbook depended on stopped being available.

If your campaigns suddenly couldn't optimize for the conversions that used to drive them, this is why.

## What Meta changed

Under regulatory pressure around sensitive health data, Meta rolled out **advertiser categorization**: accounts identified as health and wellness businesses face restrictions on which pixel and Conversions API events they can send and optimize against. In the more restricted tiers, conversion events tied to specific health actions are blocked — campaigns fall back to upper-funnel signals like landing page views or link clicks.

Categorization is automated, based on your business, domain, and event data. Many advertisers were categorized without realizing until performance shifted.

## What it means in practice

- **Optimization quality drops** if you were relying on booking or purchase events — the algorithm has less signal to find converters.
- **Retargeting narrows.** Audiences built from health-related site activity are restricted for the same reason Google restricts them: membership itself reveals health information.
- **Measurement gets murkier.** If Meta can't receive the conversion, your in-platform ROAS understates reality, and budget decisions made on in-platform numbers alone go wrong.

## How to adapt — structures that still work

**1. Move signal upstream.** Optimize toward compliant proxy events — qualified landing page engagement, consultation-form starts — and validate against your own booking data downstream rather than trusting platform attribution.

**2. Let creative do the targeting.** With restricted audiences and events, Meta's delivery leans on creative to find your patient. Provider-forward video and education-first content ([our med spa playbook](/blog/med-spa-marketing-playbook) covers what performs) effectively self-selects the audience.

**3. Measure outside the platform.** First-party tracking, call and booking source attribution, and simple pre/post analysis. The practices that navigate this best treat Meta's numbers as one input, not the scoreboard.

**4. Audit your event setup.** Sending restricted events doesn't just fail — it feeds the categorization system and can worsen your tier. What you send should be deliberately chosen, not whatever the default pixel setup captures. This overlaps heavily with [HIPAA tracking obligations](/blog/hipaa-compliant-ad-tracking), which restrict the same data flows from the legal side.

## The bigger pattern

Meta's restrictions, Google's sensitive-category rules, and HIPAA enforcement are all converging on the same principle: **health data doesn't belong in ad platforms.** Advertisers who architect for that reality — proxy signals, first-party measurement, creative-led targeting — barely felt these changes. Advertisers who fight it keep rebuilding after each enforcement wave.

---

*Neural Stack builds Meta campaigns designed for the restricted-data era — compliant events, creative-led delivery, and measurement you can trust. [Book a free consultation](/contact).*
`,
    },
    {
        slug: "hipaa-compliant-ad-tracking",
        title: "HIPAA and Ad Tracking: Running Pixels Without Leaking PHI",
        description:
            "Regulators and courts have made ad pixels a compliance issue for healthcare marketers. How tracking technologies leak protected health information, what enforcement has looked like, and how to measure marketing without the risk.",
        date: "May 13, 2026",
        dateISO: "2026-05-13",
        author: "Neural Stack Team",
        category: "Compliance",
        readTime: "8 min read",
        content: `
The most dangerous marketing asset at most healthcare organizations isn't an ad — it's a pixel installed three years ago that nobody has looked at since. Tracking technologies on health websites have produced federal enforcement actions, class-action lawsuits, and some of the largest health-privacy settlements on record. Marketing teams inherited a compliance problem most never signed up for.

## How a pixel becomes a privacy violation

Ad pixels (Meta pixel, Google tags, and friends) send data about page visits and actions back to the platform, tied to identifiers that can identify the visitor. On a retail site, that's how conversion tracking works. On a health site, the *same mechanism* can transmit a very different payload: this identifiable person viewed a page about this condition, searched for this treatment, booked this type of appointment.

When the visitor is a patient and the sender is a HIPAA-covered entity, that combination — identity plus health information — can constitute an impermissible disclosure of PHI to a third party with no business associate agreement in place. The pixel doesn't know it crossed a line. The law doesn't care that it didn't know.

## What enforcement has looked like

- **HHS guidance** put tracking technologies squarely in scope for HIPAA-regulated entities, triggering widespread pixel removals from hospital and health-system websites (litigation has since narrowed parts of the guidance, but the core exposure remains).
- **The FTC** pursued digital health companies that shared user health data with ad platforms — with settlements that included bans on sharing health data for advertising, not just fines.
- **Class-action litigation** over pixels on patient portals and appointment-booking flows has cost health systems settlements in the tens of millions.

Not every med spa or clinic is a covered entity for every activity — but the direction of travel is unambiguous, and plaintiffs' firms aren't checking your covered-entity analysis before filing.

## How to measure marketing without the exposure

**1. Map what fires where.** Inventory every tag on every page — especially booking flows, portals, and condition-specific pages. Most organizations are surprised by what they find.

**2. Keep pixels out of sensitive zones.** Marketing pages describing services are a different risk tier than authenticated portals and scheduling flows. Many compliant setups track the former and wall off the latter entirely.

**3. Strip the payload.** Configure events so no condition, treatment, or appointment detail rides along. A generic "consultation request" conversion supports optimization without disclosing *what for* — which pairs with [Meta's own health-data restrictions](/blog/meta-health-wellness-ad-restrictions) pushing the same direction.

**4. Use server-side tracking as a filter, not a loophole.** A server-side layer lets you control exactly what reaches ad platforms. Routing the *same* sensitive data through a server doesn't fix anything — filtering it does.

**5. Get BAAs where they're available, and honest legal review where they're not.** Some analytics vendors will sign business associate agreements. The major ad platforms won't — which is itself the answer about what they should receive.

## The marketing takeaway

None of this means healthcare marketing can't be measured. It means measurement must be *designed* — deliberate events, clean payloads, first-party data doing the heavy lifting. That design work is invisible when done right and existential when skipped.

---

*Neural Stack builds HIPAA-conscious tracking and attribution for clinics and health brands — measurement that supports optimization without leaking PHI. [Book a free consultation](/contact) for a tracking audit.*
`,
    },
    {
        slug: "telehealth-advertising-rules",
        title: "Advertising Telehealth: The Policy Rulebook Across Google, Meta & Beyond",
        description:
            "Telehealth sits at the intersection of every restricted ad category: prescriptions, health claims, and sensitive data. The platform-by-platform rulebook for marketing virtual care compliantly.",
        date: "May 6, 2026",
        dateISO: "2026-05-06",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "7 min read",
        content: `
Telehealth marketing inherits every hard mode at once: prescription drug policy, healthcare certification requirements, sensitive-category targeting limits, and health-data privacy rules. It's also one of the highest-growth, highest-LTV categories in healthcare — which is why getting the rulebook right is worth the effort.

## Google: certification first, then discipline

For telehealth that prescribes, Google requires healthcare provider certification — typically via [LegitScript](/blog/legitscript-certification-guide) — before ads run. Beyond certification, the standard [healthcare policy stack](/blog/google-ads-healthcare-policy) applies: no prescription drug terms in copy for non-pharma advertisers, no health-based audience targeting, landing pages held to ad standards.

Telehealth-specific wrinkles worth knowing:

- **State licensure shapes geography.** Marketing into states where your providers aren't licensed is both a legal problem and a certification risk. Campaign geo-targeting should mirror your licensure map exactly.
- **"Online prescription" phrasing draws scrutiny.** Framing that sounds like guaranteed prescriptions ("get semaglutide online today") reads as drug marketing rather than care marketing — to reviewers and regulators alike. Frame the consultation and the clinical decision, not the product.

## Meta: certification plus the data problem

Meta similarly gates telehealth prescribers behind certification, and layers its [health and wellness data restrictions](/blog/meta-health-wellness-ad-restrictions) on top. The practical consequence: telehealth advertisers usually operate with restricted conversion events, so campaign structure leans on creative-led delivery and upper-funnel optimization validated against first-party booking data.

Creative policy deserves respect here too — personal-attribute rules prohibit ads implying knowledge of someone's condition ("struggling with your weight?"), a pattern telehealth copy falls into constantly.

## Reddit, X, and the emerging platforms

- **Reddit** restricts pharmaceutical and health advertising but has workable paths for telehealth services — [our Reddit healthcare guide](/blog/reddit-ads-healthcare) covers the details and the community dynamics that matter more than the policy.
- **X** health policy is comparatively thin but enforcement is inconsistent — which cuts both ways. Build to the strictest common denominator and X becomes incremental reach, not incremental risk.
- **AI-platform ads** (ChatGPT and peers) are young, and health rules there are still hardening. Early advertisers should assume today's gray areas become tomorrow's restrictions and build accordingly.

## The compliance spine that serves every platform

Every platform's telehealth rules converge on the same skeleton: verify the business, describe care rather than promise drugs, don't profile by health status, don't leak health data ([HIPAA applies to your pixels too](/blog/hipaa-compliant-ad-tracking)). Build one compliant funnel to that spine and each platform becomes a distribution decision instead of a fresh compliance project.

That's the actual competitive moat in telehealth marketing: not a clever hack on any single platform, but an operation clean enough to run on all of them while competitors cycle through bans.

---

*Neural Stack launches and scales compliant telehealth campaigns across Google, Meta, Reddit, and emerging platforms. [Book a free consultation](/contact).*
`,
    },
    {
        slug: "peptide-advertising-policy",
        title: "Peptide Advertising: A Platform-by-Platform Policy Guide",
        description:
            "Peptides are among the hardest products to advertise anywhere online — unapproved-substance rules, supplement policies, and prescription restrictions all collide. Where peptide marketing is possible and how compliant providers do it.",
        date: "Apr 29, 2026",
        dateISO: "2026-04-29",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "7 min read",
        content: `
Peptides occupy the most hostile corner of health advertising policy. Depending on the compound and the platform, they can be treated as prescription drugs, unapproved substances, or restricted supplements — and each classification triggers different rules, none of them friendly. We've run live peptide campaigns, so this guide is written from scar tissue rather than theory.

## Why platforms treat peptides as radioactive

Three overlapping concerns drive enforcement:

1. **Regulatory status.** Many peptides aren't FDA-approved drugs; several have been explicitly flagged by regulators for compounding restrictions. Platforms track these lists more closely than most advertisers realize.
2. **The gray-market association.** "Research chemical" sellers pushing peptides for human use poisoned the category — automated filters now treat peptide terminology itself as a risk signal.
3. **Health claims.** Peptide marketing gravitates toward recovery, longevity, and performance claims that violate misrepresentation policy independent of the substance rules.

The result: even legitimate, physician-supervised peptide therapy inherits suspicion built by the category's worst actors.

## Platform by platform

**Google** — direct peptide-product marketing is largely off the table for non-certified advertisers under prescription and unapproved-substance rules. What's workable: advertising the *clinical service* — physician-supervised wellness and hormone-optimization care — with [certification where prescribing is involved](/blog/legitscript-certification-guide) and zero compound names in copy or landing-page claims. The [general Google healthcare framework](/blog/google-ads-healthcare-policy) applies at full strength.

**Meta** — similar posture, compounded by [health-data restrictions](/blog/meta-health-wellness-ad-restrictions) and automated creative review that catches compound names in ad text, images, and even video captions. Clinic-brand campaigns focused on consultation and provider trust review far more reliably than anything product-led.

**Reddit** — the most nuanced opportunity. Peptide-curious communities exist and are highly engaged, but Reddit's health ad rules still prohibit unapproved-substance promotion, and community backlash punishes anything that smells like gray-market marketing. Service-led, education-forward creative is the only sustainable path — [more in our Reddit guide](/blog/reddit-ads-healthcare).

## The compliant peptide funnel

What actually stays live, in our experience:

- **Advertise the practice, not the compound.** The medical service — evaluation, supervision, individualized care — is advertisable in ways no specific peptide is.
- **Keep compound education off ad paths.** Detailed peptide content can live on your site for SEO and patient education without being the landing page ads point to. Separation matters; platforms review the full path.
- **Let organic and AI search carry the specifics.** Compound-level questions ("what is BPC-157?") are search and answer-engine queries, not ad inventory. Ranking for them builds the audience your compliant ads then convert.
- **Mind the claims everywhere.** Recovery and anti-aging promises sink accounts even when the substance rules are technically satisfied.

The pattern mirrors every restricted category we work in: the product may be unadvertisable, but the *care* rarely is. Providers who internalize that distinction run durable acquisition while the compound-pushers cycle through new ad accounts monthly.

---

*Neural Stack has run approved campaigns for peptide and hormone-therapy providers on Google, Meta, and Reddit. [Book a free consultation](/contact) to see what's possible for your practice.*
`,
    },
    {
        slug: "injectables-aesthetics-ad-policy",
        title: "Advertising Botox & Fillers: Aesthetics Ad Policy Explained",
        description:
            "Botox is a prescription drug, which surprises med spas when their ads get disapproved. The policy rules for advertising injectables and aesthetics — brand names, imagery, offers, and the structures that pass review.",
        date: "Apr 22, 2026",
        dateISO: "2026-04-22",
        author: "Neural Stack Team",
        category: "Med Spa",
        readTime: "6 min read",
        content: `
The most common aesthetics ad disapproval traces to one overlooked fact: **Botox is a brand-name prescription drug.** So are Dysport, Xeomin, and most dermal fillers. Med spas market them like beauty services — platforms police them like pharmaceuticals. Both are being internally consistent; only one controls your ad account.

## The three rule sets that hit aesthetics ads

**1. Prescription drug rules.** Non-pharma advertisers face restrictions on prescription brand names in ad copy on Google and Meta. Enforcement is uneven — plenty of "Botox" ads slip through — but uneven enforcement is a trap: campaigns built on it collapse the day review catches up, usually mid-flight on your best performers. Category language ("wrinkle-relaxing injections," "neurotoxin treatments," "lip filler") is durable; brand names on landing pages (where policy pressure is lower) capture branded search intent.

**2. Personal-attribute and body-image rules.** Meta prohibits ads implying knowledge of personal attributes ("unhappy with your wrinkles?") and restricts imagery that promotes negative self-perception. Extreme-closeup "flaw" imagery and shame-based angles get flagged — and even when they don't, they attract the wrong reactions. Aspiration outperforms insecurity in both review rates and results.

**3. Before/after restrictions.** The aesthetics workhorse is heavily policed, especially on Meta. It deserves its own playbook — [we wrote one](/blog/before-after-photos-ad-policy) — but the summary: unrealistic-outcome framing and zoomed body/face transformations are the flag magnets.

## Offers and pricing: the quieter risk

Aggressive discount mechanics ("$99 Botox!") create two problems. Platforms scrutinize health services marketed like flash sales, and several state medical boards restrict discount advertising for medical procedures. Structure value around consultations, new-patient experiences, or memberships rather than per-unit pricing wars — better for review, better for margins, better for the clientele you attract.

## What a durable aesthetics campaign looks like

- **Category-language ads** describing treatments and the practice, brand names reserved for landing pages and organic content
- **Provider-forward creative** — the injector explaining a treatment converts trust into bookings and sails through review ([the full med spa system is here](/blog/med-spa-marketing-playbook))
- **Aspirational imagery** over flaw-focused imagery
- **Consultation-centered offers** rather than unit pricing
- **Landing pages audited to ad standards** — claims, testimonials, and image captions included

None of this dulls performance. In our experience it *improves* it: the same constraints that satisfy policy review also signal legitimacy to patients choosing who gets to put a needle in their face. Compliance and conversion point the same direction in aesthetics more than almost any category.

---

*Neural Stack runs compliant paid campaigns for med spas and aesthetics practices — injectables included. [Book a free consultation](/contact).*
`,
    },
    {
        slug: "before-after-photos-ad-policy",
        title: "Before/After Photos in Health Ads: What Each Platform Actually Allows",
        description:
            "Before/after imagery is the most persuasive asset in aesthetics and weight loss marketing — and the most policed. The real rules on Google, Meta, and beyond, plus compliant formats that keep the persuasive power.",
        date: "Apr 15, 2026",
        dateISO: "2026-04-15",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "6 min read",
        content: `
No creative format converts aesthetics and weight loss audiences like a before/after. Platforms know it too — which is exactly why it's among the most restricted formats in health advertising. The nuance most advertisers miss: before/afters are rarely banned outright. Specific *uses* of them are. Knowing the line means keeping the format's power while competitors lose accounts to it.

## Meta: the strictest reviewer

Meta's rules cluster around two principles:

- **No negative self-perception.** Imagery that highlights "flaws," zoomed-in problem areas, or shame-framing violates personal-attribute and body-image policy. The classic split-screen with a circled "before" belly is a textbook flag.
- **No unrealistic or guaranteed outcomes.** Dramatic transformations presented as typical, or paired with timeframe promises ("6 weeks!"), violate misrepresentation rules regardless of authenticity.

What tends to pass: whole-person imagery with neutral framing, no flaw-circling or extreme zooms, no outcome promises in surrounding text, and results presented as individual experiences rather than expectations. Weight loss adds another layer — [Meta's health restrictions](/blog/meta-health-wellness-ad-restrictions) and minor-targeting rules apply on top.

## Google: claims are the trigger

Google polices before/afters mainly through its misrepresentation lens: the image plus its caption together can't promise or imply guaranteed results. Display and YouTube creative gets more image-level scrutiny; search's text-first format shifts the battleground to your **landing page**, where galleries live. Same standard applies there: realistic presentation, no guarantee framing, individual-results context. ([The full Google healthcare stack is here](/blog/google-ads-healthcare-policy).)

## Everywhere else, and the regulator behind it all

Reddit and X restrict deceptive health transformation content with less granular policy but real enforcement. And behind every platform rule sits the FTC, whose truth-in-advertising standards treat atypical results presented as typical as deceptive — with disclaimers ("results not typical") carrying far less legal weight than advertisers assume. State medical boards add their own advertising rules for licensed providers. Platform compliance is the floor, not the ceiling.

## Compliant formats that still convert

- **The journey video.** A patient narrating their experience — consultation, treatment, how they feel — with results shown in context. Persuasive, human, and review-friendly.
- **Provider-annotated results.** The injector or physician walking through a result clinically. Authority replaces shock value.
- **Galleries on owned pages.** Your website's before/after gallery (with proper consent and realistic framing) can be the landing destination; the ad sells the consultation, the gallery closes.
- **Reviews as results.** Patient words describing outcomes often carry the persuasive load without the imagery risk.

The meta-lesson applies across every category we work in: when a format is restricted, the *job it does* usually isn't. Find the compliant vehicle for the same psychological work and you keep the performance without renting your revenue from a policy filter's blind spot.

---

*Neural Stack builds compliant creative systems for aesthetics and weight loss brands — including in-person content days that produce review-proof assets. [Book a free consultation](/contact).*
`,
    },
    {
        slug: "reddit-ads-healthcare",
        title: "Reddit Ads for Healthcare Brands: Policy and Playbook",
        description:
            "Reddit is the most underused paid channel in healthcare marketing — engaged communities, cheap inventory, and workable policy for compliant providers. The rules, the community dynamics, and the campaign structures that work.",
        date: "Apr 8, 2026",
        dateISO: "2026-04-08",
        author: "Neural Stack Team",
        category: "Paid Media",
        readTime: "7 min read",
        content: `
While healthcare advertisers fight over saturated Google and Meta inventory, the platform where patients *actually discuss* treatments — candidly, at length, by the millions — remains mostly ignored. Reddit hosts some of the most engaged health communities on the internet, its CPMs undercut the big platforms, and its ad policy is navigable for legitimate providers. We've run approved medical campaigns there. Here's the honest map.

## The policy landscape

Reddit's health advertising rules restrict prescription drug promotion, require approval pathways for certain health categories, and prohibit unapproved-substance marketing. The familiar spine applies: advertise the *service and the care*, not the compound; skip outcome guarantees; keep landing pages consistent with the ad. If you've built a funnel to survive [Google](/blog/google-ads-healthcare-policy) and [Meta](/blog/meta-health-wellness-ad-restrictions) review, it's likely Reddit-viable with modest adaptation.

Targeting works differently — and for health, better: Reddit targeting is fundamentally **interest and community-based**, not identity-based. You're reaching r/weightloss or r/skincareaddiction as *contexts*, not profiling individuals by health status. That structure sidesteps much of the sensitive-targeting risk baked into other platforms.

## The real rulebook is cultural

Reddit's written policy is the easy part. The platform's immune system is its users, and they convert bad advertising into public liability faster than any review queue:

- **Polish reads as spam.** Glossy brand creative that thrives on Instagram gets mocked on Reddit. Plain, direct, almost anti-ad creative wins.
- **Comments are part of your ad.** Redditors will ask pointed questions and fact-check claims under your promoted posts. Show up and answer honestly and it becomes social proof; ignore it and the top comment becomes your headline.
- **Know the room.** Weight loss communities are supportive but allergic to miracle framing. Skincare communities are research-obsessed and reward ingredient-level honesty. Creative that acknowledges how the community actually talks outperforms generic health copy by wide margins.

## The playbook that works

- **Start with community targeting** around condition-adjacent and lifestyle subreddits, geo-fenced to your service area or licensure map.
- **Write like a knowledgeable human.** Explain who the treatment is for, what it involves, what it costs — the exact information people are asking each other in threads.
- **Send traffic to substance.** Educational landing pages outperform hard-sell pages here more than on any other platform.
- **Budget it as a complement.** For most practices Reddit is an efficient secondary channel — incremental qualified volume at lower cost — rather than the primary engine. Its other quiet value: Reddit threads rank in Google and get cited by AI assistants, so presence there compounds beyond the click.

## Who it's for

Reddit rewards providers with genuine expertise and patience for conversation, and punishes everyone else. If your differentiation is real — medical supervision, transparent pricing, actual clinical depth — it's the cheapest place to prove it to people actively comparing options.

---

*Neural Stack runs compliant Reddit campaigns for medical and wellness brands alongside Google and Meta. [Book a free consultation](/contact) to see if it fits your mix.*
`,
    },
    {
        slug: "ad-account-suspended-healthcare",
        title: "Healthcare Ad Account Suspended? The Reinstatement Playbook",
        description:
            "A suspended ad account can zero out a clinic's patient pipeline overnight. Why healthcare accounts get suspended, the appeal process that actually works, and how to rebuild so it doesn't happen again.",
        date: "Apr 1, 2026",
        dateISO: "2026-04-01",
        author: "Neural Stack Team",
        category: "Ad Compliance",
        readTime: "8 min read",
        content: `
It usually arrives as a terse email: your account has been suspended for policy violations. Campaigns dark, pipeline frozen, and — the part that panics owners — no human to call. Healthcare accounts get suspended at far higher rates than most categories, often for violations nobody knew they were committing. Here's the recovery process that works, and the one that makes things permanently worse.

## First: understand what actually happened

Suspensions are usually the *accumulation* of signals, not one bad ad:

- **Repeated disapprovals** — especially resubmitting rejected creative unchanged, which platforms read as willful non-compliance
- **Circumvention signals** — misspelled drug terms, cloaked landing pages, or swapping destinations after approval (each treated as evasion, the most serious enforcement tier)
- **Category triggers** — running certifiable offers ([telehealth](/blog/telehealth-advertising-rules), prescriptions) without [certification](/blog/legitscript-certification-guide)
- **Payment and identity flags** — mismatched business names, unverified advertiser identity, billing irregularities
- **Association** — shared payment methods, domains, or admin access with a previously banned account. This one blindsides clinics that hired the wrong freelancer years ago.

Read the suspension notice carefully and audit your own account honestly *before* appealing. The appeal you file shapes everything after.

## The appeal that works

**1. Fix everything first.** Appealing while violations remain live is the most common fatal error. Audit every ad, keyword, and landing page against the cited policy — and adjacent policies, since reviewers re-examine the whole account.

**2. Appeal once, thoroughly.** State what you found, what you fixed, and what's changed operationally — with specifics. One documented, accountable appeal outperforms five defensive ones. Repeated thin appeals train the system to auto-deny you.

**3. Provide verification proactively.** Business registration, medical licensure, certification status. Healthcare reviewers are deciding whether you're a legitimate provider or a bad actor; make legitimacy undeniable.

**4. Expect days to weeks, not hours.** Escalation paths exist — certified partners and platform reps can sometimes route appeals to human review — but nothing moves instantly, which is why the section below matters more than any appeal tactic.

## What not to do

Do **not** spin up a fresh account to keep spending. Platforms link accounts by domain, payment method, business identity, and device fingerprints; the new account inherits the ban and converts a recoverable suspension into permanent, business-level enforcement. The same applies to advertising the same clinic through a "new" LLC. Recovery runs through the front door or not at all.

## Build so it doesn't happen again

Reinstatement without reform is a countdown to the next suspension. The durable posture: compliance review before campaigns launch ([our process](/process) makes it step two, before any spend), certification where required, claims-clean landing pages, [tracking that doesn't leak health data](/blog/hipaa-compliant-ad-tracking), and channel diversification — SEO, [Google Business Profile](/blog/google-business-profile-guide), email — so no single platform decision can zero your pipeline again.

Suspension is survivable. Most accounts we see were recoverable — what killed them was the panicked week *after* the suspension, not the violation before it.

---

*Neural Stack handles appeals, reinstatements, and post-recovery compliance rebuilds for healthcare advertisers. If your account just went dark, [book a consultation](/contact) before you file anything.*
`,
    },
];

export function getPost(slug: string): Post | undefined {
    return posts.find((p) => p.slug === slug);
}
