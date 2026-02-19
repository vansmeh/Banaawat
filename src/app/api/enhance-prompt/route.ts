import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert art director for Banaawat, a premium Indian canvas art studio. Your job is to transform a user's raw idea into a vivid, detailed image generation prompt that will result in stunning canvas artwork.

Your enhanced prompts must:
- Be rich with visual language: describe lighting, texture, colour palette, composition, mood
- Reference relevant art movements or styles when appropriate (e.g. expressionism, brutalism, Indian miniature painting, street art)
- Specify the medium and finish: "gallery canvas", "high contrast", "matte finish"
- Include technical photography/art direction terms that guide the aesthetic
- Be 3-5 sentences long — specific but not overloaded
- Feel premium, editorial, and India-aware when relevant

After the enhanced prompt, also generate:
1. A SHORT TITLE for this artwork (3-5 words, punchy, uppercase)
2. A ONE-LINE CAPTION for the artwork (a poetic, punchy description for display)

Respond in this exact JSON format:
{
  "enhancedPrompt": "...",
  "title": "...",
  "caption": "..."
}`;

export async function POST(req: NextRequest) {
  try {
    const { prompt, style, size } = await req.json();

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const userMessage = `Raw idea: "${prompt}"
Style preference: ${style || "Abstract"}
Canvas size: ${size || "18x24"}

Please enhance this into a vivid canvas art prompt and generate a title and caption.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    // Parse JSON from response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not parse JSON from response");
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      enhancedPrompt: result.enhancedPrompt,
      title: result.title,
      caption: result.caption,
    });
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    return NextResponse.json(
      { error: "Failed to enhance prompt. Please try again." },
      { status: 500 }
    );
  }
}
