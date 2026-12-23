import type { MetadataRoute } from "next";

// Zoek- en AI-bots expliciet welkom (ook trainingsbots: besluit 23-12, de site wil overal genoemd worden).
const BOTS = [
  "Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User",
  "Claude-SearchBot", "ClaudeBot", "Claude-User", "PerplexityBot", "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...BOTS.map((userAgent) => ({ userAgent, allow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://www.touchaiagency.com/sitemap.xml",
  };
}
