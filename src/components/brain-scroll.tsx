"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Megaphone, ShieldCheck, Search, Camera, Laptop, MapPin } from "lucide-react";

type Service = {
    title: string;
    region: string;
    trait: string;
    icon: React.ElementType;
    accent: "primary" | "secondary";
    side: "left" | "right";
    top: number; // % vertical position of the label
    line: { x1: number; y1: number; x2: number; y2: number }; // percent coords 0..100
};

// Each service is mapped to the brain region whose "job" it mirrors.
const SERVICES: Service[] = [
    {
        title: "Paid Media & Ads",
        region: "Frontal Lobe",
        trait: "Strategy & decision-making",
        icon: Megaphone,
        accent: "primary",
        side: "left",
        top: 20,
        line: { x1: 21, y1: 22, x2: 43, y2: 33 },
    },
    {
        title: "Ad Compliance & Policy",
        region: "Prefrontal Cortex",
        trait: "Judgment & self-control",
        icon: ShieldCheck,
        accent: "secondary",
        side: "right",
        top: 17,
        line: { x1: 79, y1: 19, x2: 57, y2: 30 },
    },
    {
        title: "SEO",
        region: "Left Hemisphere",
        trait: "Logic, language & analysis",
        icon: Search,
        accent: "primary",
        side: "left",
        top: 47,
        line: { x1: 21, y1: 49, x2: 38, y2: 51 },
    },
    {
        title: "Content Creation",
        region: "Right Hemisphere",
        trait: "Creativity & imagination",
        icon: Camera,
        accent: "secondary",
        side: "right",
        top: 47,
        line: { x1: 79, y1: 49, x2: 62, y2: 51 },
    },
    {
        title: "Web Development",
        region: "Parietal Lobe",
        trait: "Structure & spatial building",
        icon: Laptop,
        accent: "primary",
        side: "left",
        top: 74,
        line: { x1: 21, y1: 76, x2: 45, y2: 63 },
    },
    {
        title: "Google Business Profile",
        region: "Temporal Lobe",
        trait: "Memory & sense of place",
        icon: MapPin,
        accent: "primary",
        side: "right",
        top: 74,
        line: { x1: 79, y1: 76, x2: 58, y2: 65 },
    },
];

export function BrainScroll() {
    const sectionRef = React.useRef<HTMLDivElement>(null);
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const targetProgress = React.useRef(0);
    const [active, setActive] = React.useState(-1);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // Scroll only sets the target; a rAF loop below eases the video toward it,
    // so the scrub stays fluid even when scroll events arrive in bursts.
    useMotionValueEvent(scrollYProgress, "change", (p) => {
        targetProgress.current = p;
        // Reveal window runs from ~10% to ~95% of the scroll.
        const start = 0.1;
        const end = 0.95;
        const t = Math.max(0, Math.min(1, (p - start) / (end - start)));
        const idx = Math.min(SERVICES.length - 1, Math.floor(t * SERVICES.length));
        setActive(p < start ? -1 : idx);
    });

    // Smooth scrub loop: lerp the playhead toward the scroll target each frame.
    React.useEffect(() => {
        let raf = 0;
        let current = 0;
        const tick = () => {
            const video = videoRef.current;
            if (video && video.duration && !Number.isNaN(video.duration)) {
                current += (targetProgress.current - current) * 0.12;
                const time = Math.min(current, 0.999) * video.duration;
                if (Math.abs(video.currentTime - time) > 0.01) {
                    video.currentTime = time;
                }
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <section ref={sectionRef} className="relative h-[500vh]">
            {/* Pinned viewport */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                {/* Section heading */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center z-30 px-4 w-full max-w-2xl">
                    <p className="text-secondary uppercase tracking-[0.3em] text-xs font-semibold mb-3">
                        The Whole Brain
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                        Every Discipline, One Mind
                    </h2>
                    <p className="text-blue-100/70 text-sm md:text-base mt-3 hidden md:block">
                        Scroll to see how each service maps to the way a brain actually works.
                    </p>
                </div>

                {/* Rotating brain video */}
                <video
                    ref={videoRef}
                    src="/brain-rotate-scrub.mp4"
                    muted
                    playsInline
                    preload="auto"
                    className="h-[64vh] max-h-[640px] w-auto object-contain pointer-events-none select-none mix-blend-screen"
                    style={{
                        WebkitMaskImage:
                            "radial-gradient(circle at 50% 47%, #000 54%, transparent 73%)",
                        maskImage:
                            "radial-gradient(circle at 50% 47%, #000 54%, transparent 73%)",
                    }}
                />

                {/* Connector lines (desktop) */}
                <svg
                    className="absolute inset-0 w-full h-full hidden md:block pointer-events-none z-20"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    {SERVICES.map((s, i) => (
                        <g key={s.title}>
                            <motion.line
                                x1={s.line.x1}
                                y1={s.line.y1}
                                x2={s.line.x2}
                                y2={s.line.y2}
                                stroke={s.accent === "secondary" ? "#E91E63" : "#9C27B0"}
                                strokeWidth={1}
                                vectorEffect="non-scaling-stroke"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={
                                    active >= i
                                        ? { pathLength: 1, opacity: 0.8 }
                                        : { pathLength: 0, opacity: 0 }
                                }
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                            <motion.circle
                                cx={s.line.x2}
                                cy={s.line.y2}
                                r={0.6}
                                fill={s.accent === "secondary" ? "#E91E63" : "#9C27B0"}
                                vectorEffect="non-scaling-stroke"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={active >= i ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                            />
                        </g>
                    ))}
                </svg>

                {/* Service labels (desktop) */}
                <div className="absolute inset-0 hidden md:block pointer-events-none z-20">
                    {SERVICES.map((s, i) => (
                        <motion.div
                            key={s.title}
                            className="absolute w-[260px]"
                            style={{
                                top: `${s.top}%`,
                                ...(s.side === "left" ? { left: "3%" } : { right: "3%" }),
                                transform: "translateY(-50%)",
                            }}
                            initial={{ opacity: 0, x: s.side === "left" ? -30 : 30 }}
                            animate={
                                active >= i
                                    ? { opacity: 1, x: 0 }
                                    : { opacity: 0, x: s.side === "left" ? -30 : 30 }
                            }
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <div
                                className={`glass rounded-2xl p-5 border ${s.accent === "secondary"
                                    ? "border-secondary/40"
                                    : "border-primary/30"
                                    } ${s.side === "right" ? "text-right" : ""}`}
                            >
                                <div
                                    className={`flex items-center gap-3 mb-2 ${s.side === "right" ? "flex-row-reverse" : ""
                                        }`}
                                >
                                    <div
                                        className={`p-2 rounded-lg ${s.accent === "secondary" ? "bg-secondary/20" : "bg-primary/20"
                                            }`}
                                    >
                                        <s.icon
                                            className={`w-5 h-5 ${s.accent === "secondary" ? "text-secondary" : "text-primary"
                                                }`}
                                        />
                                    </div>
                                    <h3 className="font-bold text-white">{s.title}</h3>
                                </div>
                                <p
                                    className={`text-xs font-semibold uppercase tracking-wider ${s.accent === "secondary" ? "text-secondary" : "text-primary"
                                        }`}
                                >
                                    {s.region}
                                </p>
                                <p className="text-xs text-blue-100/70 mt-1">{s.trait}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile: single active-service card + progress dots */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[88%] max-w-sm md:hidden z-20">
                    {SERVICES.map((s, i) => (
                        <motion.div
                            key={s.title}
                            className="absolute inset-x-0 bottom-0"
                            initial={false}
                            animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 12 }}
                            transition={{ duration: 0.35 }}
                            style={{ pointerEvents: active === i ? "auto" : "none" }}
                        >
                            <div
                                className={`glass rounded-2xl p-5 border text-center ${s.accent === "secondary" ? "border-secondary/40" : "border-primary/30"
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-3 mb-1">
                                    <s.icon
                                        className={`w-5 h-5 ${s.accent === "secondary" ? "text-secondary" : "text-primary"
                                            }`}
                                    />
                                    <h3 className="font-bold text-white">{s.title}</h3>
                                </div>
                                <p
                                    className={`text-xs font-semibold uppercase tracking-wider ${s.accent === "secondary" ? "text-secondary" : "text-primary"
                                        }`}
                                >
                                    {s.region} — {s.trait}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                    <div className="flex justify-center gap-1.5 mt-40">
                        {SERVICES.map((s, i) => (
                            <span
                                key={s.title}
                                className={`h-1.5 rounded-full transition-all duration-300 ${active >= i
                                    ? s.accent === "secondary"
                                        ? "bg-secondary w-5"
                                        : "bg-primary w-5"
                                    : "bg-white/20 w-1.5"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
