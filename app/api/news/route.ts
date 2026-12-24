import Parser from "rss-parser";
import { NextResponse } from "next/server";
import { rssFeeds } from "@/lib/news";

export const revalidate = 900;

export async function GET() {
  const parser = new Parser({ timeout: 10000, headers: { "User-Agent": "TechPulseNewsReader/1.0" } });
  const results = await Promise.allSettled(rssFeeds.map(async feed => {
    const parsed = await parser.parseURL(feed.url);
    return (parsed.items || []).slice(0, 12).map(item => ({
      title: item.title || "Untitled story",
      link: item.link || "",
      publishedAt: item.isoDate || item.pubDate || null,
      excerpt: item.contentSnippet || item.summary || "",
      publisher: feed.name
    }));
  }));
  const items = results.flatMap(r => r.status === "fulfilled" ? r.value : []);
  return NextResponse.json({ items, sources: rssFeeds.map(f => f.name), note: "Headlines and excerpts are provided by their original publishers. Check each publisher's terms before reuse." });
}