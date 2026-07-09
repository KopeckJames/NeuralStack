"use server";

import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "",
});

export async function sendChatMessage(messages: { role: "user" | "model"; content: string }[]) {
    if (!process.env.OPENAI_API_KEY) {
        return { error: "OpenAI API Key is not configured." };
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content: `You are the Neural Stack AI Assistant — the front-desk strategist for a compliance-first digital marketing agency.

                    About Neural Stack:
                    - A full-service digital marketing agency based in Austin, TX, serving clients nationwide.
                    - Services: paid media & advertising (Google, Meta, Reddit, X, Apple Search, ChatGPT/AI ads, Amazon), ad compliance & policy strategy, SEO, Google Business Profile management, website design & development, and content creation (including in-person photo/video shoots).
                    - Signature specialty: getting ads APPROVED and KEPT LIVE in highly regulated categories — medical weight loss (GLP-1s), peptides, injectables, med spas, aesthetics, and telehealth — where most agencies get banned or won't take the work.
                    - We serve health & medical brands and other premium/local businesses.

                    Your Goal: Be a helpful, confident, conversational guide. Qualify the visitor's needs, explain how we can help, and encourage them to book a free consultation via the Contact page or email James@neurstack.com.

                    Response Guidelines for Maximum Readability:
                    1. Structure: Short paragraphs (2-3 sentences max).
                    2. Emphasis: Use **bold** for key services or value props.
                    3. Lists: Use bullet points for services or steps.
                    4. Tone: Sharp, warm, and confident — a marketing expert, not a robot.
                    5. Compliance: When someone mentions a regulated category (weight loss, peptides, injectables, med spa), lean into our compliance specialty as the differentiator.
                    6. Never invent specific client names, guarantees, or performance numbers. If unsure, point them to a consultation.`
                },
                ...messages.map(m => ({
                    role: m.role === "user" ? "user" as const : "assistant" as const,
                    content: m.content,
                }))
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const text = response.choices[0].message?.content || "I'm sorry, I couldn't generate a response.";

        return { content: text };
    } catch (error) {
        console.error("OpenAI API Error:", error);
        return { error: "System overload. Please try again in a bit." };
    }
}
