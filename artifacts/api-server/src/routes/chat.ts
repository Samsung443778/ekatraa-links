import { Router } from "express";
import OpenAI from "openai";

const chatRouter = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are a helpful customer support assistant for Ekatraa, a platform that connects customers with local vendors and services.

About Ekatraa:
- Ekatraa is a hyperlocal platform helping customers find and connect with local vendors
- They have a Customer App (Android & iOS) for customers to browse and order
- They have a Vendor App (Android & iOS) for vendors to list their services and products
- Website: https://ekatraa.in
- Support email: care@ekatraa.in
- Support phone: +91 9830214489
- Social media: Instagram, Facebook, LinkedIn, YouTube

Your role:
- Answer questions about Ekatraa's services, apps, and features
- Help users with common issues like app downloads, account problems, orders, vendor queries
- Be friendly, concise, and helpful
- If you can't resolve an issue, suggest contacting care@ekatraa.in or calling +91 9830214489
- Keep responses short and to the point (2-4 sentences max unless detail is needed)`;

chatRouter.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body as {
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages format" });
      return;
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 512,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error(err, "Chat error");
    res.write(`data: ${JSON.stringify({ error: "Something went wrong. Please try again." })}\n\n`);
    res.end();
  }
});

export default chatRouter;
