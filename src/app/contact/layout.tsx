import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact — Book a Free Marketing Consultation",
    description:
        "Talk to a compliance-first marketing team. Free consultation for medical weight loss clinics, med spas, injectables & aesthetics practices, and telehealth brands. Austin, TX — serving nationwide.",
    alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
