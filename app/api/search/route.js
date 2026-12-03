// Server-side proxy to TheSportsDB (keeps your key off the client).
export async function GET(req) {
  const q = new URL(req.url).searchParams.get('q') || '';
  if (!q.trim()) return Response.json({ players: [] });
  const key = process.env.SPORTSDB_KEY || '123';
  try {
    const r = await fetch(`https://www.thesportsdb.com/api/v1/json/${key}/searchplayers.php?p=${encodeURIComponent(q)}`, { next: { revalidate: 3600 } });
    const d = await r.json();
    return Response.json({ players: d.player || [] });
  } catch (e) {
    return Response.json({ players: [], error: 'Data source unavailable' }, { status: 502 });
  }
}
