import { NextResponse } from "next/server";
import { OpenAI } from "openai";
import { SYSTEM_PROMPT } from "@/lib/academyKnowledge";
import { courses } from "@/components/Academy/coursesData";

// Initialize OpenRouter client (OpenAI-compatible API)
// Uses OPENROUTER_API_KEY from .env.local
const apiKey = process.env.OPENROUTER_API_KEY;
const openrouter = apiKey
  ? new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
    })
  : null;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    // 1. If API key is NOT configured, use fallback/mock responses
    if (!openrouter) {
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let mockReply = "";

      if (lastMessage.includes("course") || lastMessage.includes("learn") || lastMessage.includes("program") || lastMessage.includes("teach") || lastMessage.includes("offer")) {
        mockReply = `**Jetnetix Academy** offers ${courses.length} focused programs, each built around AI:\n\n${courses.map((c) => `* **${c.name}** (${c.subtitle}): ${c.duration}, ${c.timing}. [View course](${c.href})`).join("\n")}\n\nWhich one matches your goals? Tell me a bit about your background and I'll guide you.`;
      } else if (lastMessage.includes("fee") || lastMessage.includes("price") || lastMessage.includes("cost") || lastMessage.includes("pricing") || lastMessage.includes("discount") || lastMessage.includes("negotiat")) {
        mockReply = `Fees are shared directly by our admissions team. Message us on WhatsApp at **+92 343 2881398** or visit our **[Contact Page](/contact)** and we'll send you the details for your chosen course.`;
      } else if (lastMessage.includes("enroll") || lastMessage.includes("join") || lastMessage.includes("apply") || lastMessage.includes("admission") || lastMessage.includes("contact")) {
        mockReply = `You can apply directly through our **[Contact Page](/contact)** or reach out to our Admissions Office via WhatsApp at **+92 343 2881398** to reserve your seat.\n\nTimings and seats for upcoming batches are available on the **[Upcoming Batches](/upcoming-batches)** page.`;
      } else if (lastMessage.includes("live") || lastMessage.includes("recorded") || lastMessage.includes("timing") || lastMessage.includes("class")) {
        mockReply = `All classes are conducted **live** by active professionals with agency experience. Current timings:\n\n${courses.map((c) => `* **${c.name}**: ${c.timing}`).join("\n")}\n\nSee the **[Upcoming Batches](/upcoming-batches)** page for start dates.`;
      } else {
        mockReply = `Welcome to **Jetnetix Academy**! 👋\n\nI can help guide you through our professional courses, check seat availability, explain fees, or connect you with admissions.\n\n*(Note: I am running in **Demo Mode** because the \`OPENROUTER_API_KEY\` is not set in \`.env.local\`. Please ask me about "courses", "pricing", "timing", or "how to enroll" to test this demo!)*`;
      }

      // Add a small delay to simulate network latency for better UX
      await new Promise(resolve => setTimeout(resolve, 800));

      return NextResponse.json({
        content: mockReply,
        isDemo: true
      });
    }

    // 2. If OpenRouter key IS configured, call a free model via the smart router
    const response = await openrouter.chat.completions.create({
      model: "openrouter/free",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      temperature: 0.7,
      max_tokens: 800
    });

    return NextResponse.json({
      content: response.choices[0].message.content,
      isDemo: false
    });

  } catch (error) {
    console.error("Chat API error:", error);

    // Handle rate-limit or quota errors gracefully
    if (error.status === 429 || error.code === "insufficient_quota") {
      return NextResponse.json({
        content: "⚠️ **Rate Limit Reached**:\n\nThe free model has a limited number of requests per minute. Please wait a moment and try again.\n\nIf this keeps happening, you can upgrade to a paid model on [OpenRouter](https://openrouter.ai/settings/credits) for just a few cents.",
        isDemo: false
      });
    }

    return NextResponse.json({ 
      error: "Failed to process chat message. Please try again.",
      details: error.message 
    }, { status: 500 });
  }
}
