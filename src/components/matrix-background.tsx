"use client";

import * as React from "react";

// Faithful port of the original neurstack.com MatrixBackground —
// same physics, mouse interaction, glow, and term streams.
const CONFIG = {
    interactionRadius: 300,
    glowIntensity: 15,
    speedMultiplier: 2.5,
    baseColor: "#a855f7",
    activeColor: "#22d3ee",
    backgroundColor: "#0A0E45", // brand navy (original used #0a0a0f)
    baseSpeed: 1,
    maxSpeed: 3,
    horizontalDrift: 0.5,
    columnSpacing: 20,
    minStreamLength: 8,
    maxStreamLength: 20,
    fontSize: 14,
    fontFamily: "monospace",
    terms: [
        "React", "Node.js", "TypeScript", "JavaScript", "API", "REST", "GraphQL", "webpack", "npm", "Docker",
        "CSS", "HTML", "JSON", "OAuth", "JWT", "SSL", "frontend", "backend", "fullstack", "deploy",
        "server", "client", "DOM", "component", "hooks", "state", "props", "async", "await", "fetch",
        "SEO", "SERP", "keywords", "backlinks", "meta tags", "crawlers", "indexing", "ranking", "organic", "traffic",
        "CTR", "bounce rate", "sitemap", "robots.txt", "schema", "canonical", "alt text", "headings", "anchor", "domain",
        "AI", "ML", "GPT", "LLM", "neural", "tensor", "model", "training", "embeddings", "transformers",
        "inference", "prompt", "tokens", "weights", "deep learning", "NLP", "vector", "RAG", "fine-tune",
        "OpenAI", "Anthropic", "Claude", "ChatGPT", "algorithm", "dataset", "prediction",
        "engagement", "viral", "reach", "hashtag", "influencer", "followers", "content", "analytics",
        "conversion", "campaign", "audience", "brand", "ROI", "impressions", "clicks", "shares", "likes",
        "comments", "stories", "reels", "trending", "growth", "strategy", "funnel", "leads",
        "compliance", "GBP", "Google Ads", "Meta Ads", "CPL", "policy",
        "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
        "+", "-", "*", "/", "=", "<", ">", "{", "}", "[", "]", "(", ")", ";", ":", "@", "#", "$", "%", "&", "|",
        "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
        "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
        "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    ],
};

type Stream = {
    x: number;
    y: number;
    speed: number;
    chars: string[];
    phase: number;
    length: number;
    opacity: number;
};

function createStream(x: number, height: number, randomY = false): Stream {
    const length = Math.floor(
        Math.random() * (CONFIG.maxStreamLength - CONFIG.minStreamLength) + CONFIG.minStreamLength
    );
    const chars: string[] = [];
    let i = 0;
    while (i < length) {
        if (Math.random() < 0.2) {
            chars.push(CONFIG.terms[Math.floor(20 * Math.random())]);
            i += 1;
        } else {
            chars.push(CONFIG.terms[Math.floor(Math.random() * CONFIG.terms.length)]);
            i += 1;
        }
    }
    return {
        x,
        y: randomY ? Math.random() * height * 1.5 - height : -length * CONFIG.fontSize * 2,
        speed: Math.random() * (CONFIG.maxSpeed - CONFIG.baseSpeed) + CONFIG.baseSpeed,
        chars,
        phase: Math.random() * Math.PI * 2,
        length,
        opacity: 0.5 * Math.random() + 0.5,
    };
}

export function MatrixBackground() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const mouseRef = React.useRef({ x: -1000, y: -1000 });
    const streamsRef = React.useRef<Stream[]>([]);
    const rafRef = React.useRef<number | undefined>(undefined);

    React.useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const columns = Math.ceil(canvas.width / CONFIG.columnSpacing);
            const streams: Stream[] = [];
            for (let i = 0; i < columns; i++) {
                streams.push(createStream(i * CONFIG.columnSpacing, canvas.height, true));
            }
            streamsRef.current = streams;
        };
        const onMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMouseMove);
        resize();

        const draw = () => {
            ctx.fillStyle = CONFIG.backgroundColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = `${CONFIG.fontSize}px ${CONFIG.fontFamily}`;
            ctx.textBaseline = "top";
            const time = Date.now() * 0.001;

            streamsRef.current.forEach((stream) => {
                const driftX = stream.x + Math.sin(stream.phase + time) * CONFIG.horizontalDrift * 10;
                const centerY = stream.y + (stream.length * CONFIG.fontSize) / 2;
                const dx = mouseRef.current.x - driftX;
                const dy = mouseRef.current.y - centerY;
                const proximity = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / CONFIG.interactionRadius);

                stream.y += stream.speed * (1 + proximity * CONFIG.speedMultiplier);

                if (stream.y > canvas.height) {
                    const fresh = createStream(stream.x, canvas.height);
                    stream.y = fresh.y;
                    stream.chars = fresh.chars;
                    stream.length = fresh.length;
                    stream.speed = fresh.speed;
                }

                stream.chars.forEach((char, i) => {
                    const yPos = stream.y + i * CONFIG.fontSize * 1.2;
                    if (yPos < -CONFIG.fontSize || yPos > canvas.height) return;

                    const isLead = i === stream.chars.length - 1;
                    const fadeIn = i / stream.chars.length;
                    let color = CONFIG.baseColor;
                    let glow = 0;

                    if (proximity > 0) {
                        const br = parseInt(CONFIG.baseColor.slice(1, 3), 16);
                        const bg = parseInt(CONFIG.baseColor.slice(3, 5), 16);
                        const bb = parseInt(CONFIG.baseColor.slice(5, 7), 16);
                        const ar = parseInt(CONFIG.activeColor.slice(1, 3), 16);
                        const ag = parseInt(CONFIG.activeColor.slice(3, 5), 16);
                        const ab = parseInt(CONFIG.activeColor.slice(5, 7), 16);
                        const r = Math.round(br + (ar - br) * proximity);
                        const g = Math.round(bg + (ag - bg) * proximity);
                        const b = Math.round(bb + (ab - bb) * proximity);
                        color = `rgb(${r}, ${g}, ${b})`;
                        glow = proximity * CONFIG.glowIntensity;
                    }

                    ctx.globalAlpha = Math.min(1, fadeIn + proximity) * stream.opacity;
                    ctx.fillStyle = color;
                    if (glow > 0 || isLead) {
                        ctx.shadowBlur = isLead ? 10 : 5 * glow;
                        ctx.shadowColor = color;
                    } else {
                        ctx.shadowBlur = 0;
                    }
                    if (isLead) ctx.fillStyle = "#ffffff";

                    // Occasionally mutate single characters, like the original.
                    if (Math.random() < 0.005 && char.length === 1) {
                        stream.chars[i] = CONFIG.terms[Math.floor(Math.random() * CONFIG.terms.length)];
                    }

                    const xPos =
                        stream.x + Math.sin(stream.phase + 0.5 * time + 0.1 * i) * CONFIG.horizontalDrift * 20;
                    ctx.fillText(char, xPos, yPos);
                });

                ctx.globalAlpha = 1;
                ctx.shadowBlur = 0;
            });

            rafRef.current = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <div className="fixed inset-0 z-0 bg-[#0A0E45] pointer-events-none">
            <canvas ref={canvasRef} className="block w-full h-full" style={{ touchAction: "none" }} />
            {/* Radial vignette, as on the original site */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(circle, transparent 0%, rgba(0, 0, 0, 0.4) 100%)",
                }}
            />
        </div>
    );
}
