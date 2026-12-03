// AI summary from real facts. Works without a key (basic summary); with ANTHROPIC_API_KEY it uses Claude.
export async function POST(req) {
  const { player, sdb } = await req.json();
  const key = process.env.ANTHROPIC_API_KEY;
  const basic = (player.extract || '').split('. ').slice(0, 2).join('. ');
  if (!key) return Response.json({ summary: basic || 'No data available.', basic: true });
  const facts = JSON.stringify({ name: player.name, description: player.desc, bio: player.extract, extra: sdb || null });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 400,
        messages: [{ role: 'user', content: `Write a concise 4-sentence scouting summary using ONLY these facts. Do not invent statistics.\n${facts}` }] })
    });
    const d = await r.json();
    return Response.json({ summary: d.content?.[0]?.text || basic });
  } catch { return Response.json({ summary: basic, basic: true }); }
}
