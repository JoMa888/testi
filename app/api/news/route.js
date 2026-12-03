// Headlines + links from Google News RSS (no article text is copied).
export async function GET(req) {
  const q = new URL(req.url).searchParams.get('q') || 'sports';
  try {
    const r = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`, { next: { revalidate: 900 } });
    const xml = await r.text();
    const tag = (s, t) => (s.match(new RegExp(`<${t}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`)) || [])[1] || '';
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 9).map((m) => ({
      title: tag(m[1], 'title').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      link: tag(m[1], 'link'), source: tag(m[1], 'source'), date: tag(m[1], 'pubDate')
    }));
    return Response.json({ items });
  } catch { return Response.json({ items: [] }); }
}
