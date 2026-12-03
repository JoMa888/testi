// Player data + photos from Wikipedia (one request for many players). Free, no key, broad coverage.
const UA = { 'User-Agent': 'Sidelyn/0.1 (investor prototype)' };
const BASE = 'https://en.wikipedia.org/w/api.php?format=json&action=query&prop=pageimages|extracts|description&piprop=thumbnail&pithumbsize=700&exintro=1&explaintext=1&exchars=1200&exlimit=max';
export async function GET(req) {
  const sp = new URL(req.url).searchParams;
  const titles = sp.get('titles'), q = sp.get('q');
  const url = titles ? `${BASE}&redirects=1&titles=${encodeURIComponent(titles)}` : q ? `${BASE}&generator=search&gsrlimit=10&gsrsearch=${encodeURIComponent(q)}` : null;
  if (!url) return Response.json({ players: [] });
  try {
    const r = await fetch(url, { headers: UA, next: { revalidate: 86400 } });
    const d = await r.json();
    const m = {};
    for (const a of [...(d.query?.normalized || []), ...(d.query?.redirects || [])]) m[a.from] = a.to;
    const fin = (t) => { const x = m[t] || t; return m[x] || x; };
    const order = titles ? titles.split('|').map(fin) : null;
    let players = Object.values(d.query?.pages || {}).filter((p) => p.title && !p.missing).map((p) => ({
      id: String(p.pageid), name: p.title, desc: p.description || '', extract: p.extract || '', image: p.thumbnail?.source || '',
      url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_')), idx: p.index || 0 }));
    players.sort((a, b) => order ? order.indexOf(a.name) - order.indexOf(b.name) : a.idx - b.idx);
    return Response.json({ players });
  } catch (e) { return Response.json({ players: [], error: true }, { status: 502 }); }
}
