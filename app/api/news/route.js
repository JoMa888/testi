// Headlines + links from Google News RSS. The feed may include an image URL;
// when it does not, the homepage uses a neutral editorial fallback image.
export async function GET(req) {
  const q = new URL(req.url).searchParams.get('q') || 'sports';
  try {
    const r = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`, { next: { revalidate: 900 } });
    const xml = await r.text();
    const tag = (s, t) => (s.match(new RegExp(`<${t}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`)) || [])[1] || '';
    const imageFrom = (s) => {
      const match = s.match(/<(?:media:thumbnail|media:content|enclosure)\b[^>]*url=["']([^"']+)["']/i);
      return match?.[1] || '';
    };
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 9).map((m) => ({
      title: tag(m[1], 'title').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      link: tag(m[1], 'link'),
      source: tag(m[1], 'source'),
      date: tag(m[1], 'pubDate'),
      image: imageFrom(m[1]),
    }));
    return Response.json({ items });
  } catch { return Response.json({ items: [] }); }
}
