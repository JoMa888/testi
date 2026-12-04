const SPORT_IDS = {
  soccer: 'soccer',
  basketball: 'basketball',
  'formula 1': 'f1',
  motorsport: 'f1',
  'motor sport': 'f1',
  'ice hockey': 'hockey',
  hockey: 'hockey',
  golf: 'golf',
  tennis: 'tennis',
  'american football': 'american-football',
};

let rateLimitedUntil = 0;

function getSportId(sport = '') {
  return SPORT_IDS[sport.trim().toLowerCase()] || null;
}

async function searchProvider(url) {
  if (Date.now() < rateLimitedUntil) {
    const error = new Error('TheSportsDB search limit reached');
    error.status = 429;
    error.retryAfter = Math.ceil((rateLimitedUntil - Date.now()) / 1000);
    throw error;
  }

  const response = await fetch(url, { next: { revalidate: 3600 } });
  if (!response.ok) {
    const retryAfter = Number(response.headers.get('retry-after')) || 60;
    const error = new Error(`TheSportsDB request failed (${response.status})`);
    error.status = response.status;
    if (response.status === 429) {
      error.retryAfter = retryAfter;
      rateLimitedUntil = Date.now() + retryAfter * 1000;
    }
    throw error;
  }
  return response.json();
}

export async function GET(req) {
  const query = new URL(req.url).searchParams.get('q')?.trim() || '';
  if (!query) return Response.json({ players: [], teams: [] });

  const key = process.env.SPORTSDB_KEY || '123';
  const base = `https://www.thesportsdb.com/api/v1/json/${key}`;
  const [playerResult, teamResult] = await Promise.allSettled([
    searchProvider(`${base}/searchplayers.php?p=${encodeURIComponent(query)}`),
    searchProvider(`${base}/searchteams.php?t=${encodeURIComponent(query)}`),
  ]);

  if (playerResult.status === 'rejected' && teamResult.status === 'rejected') {
    console.error('Sports directory search failed:', playerResult.reason, teamResult.reason);
    const rateLimitError = [playerResult.reason, teamResult.reason].find((error) => error.status === 429);
    const retryAfter = rateLimitError?.retryAfter || 60;
    return Response.json({
      error: rateLimitError
        ? `The sports directory is rate limited. Try again in about ${retryAfter} seconds.`
        : 'The sports directory is temporarily unavailable.',
      retryAfter: rateLimitError ? retryAfter : undefined,
    }, {
      status: rateLimitError ? 429 : 502,
      headers: rateLimitError ? { 'Retry-After': String(retryAfter) } : undefined,
    });
  }

  const players = playerResult.status === 'fulfilled'
    ? (playerResult.value.player || [])
      .filter((player) => player.idPlayer && player.strPlayer && getSportId(player.strSport))
      .map((player) => ({
        ...player,
        id: `sportsdb-player-${player.idPlayer}`,
        name: player.strPlayer,
        sportId: getSportId(player.strSport),
        desc: [player.strSport, player.strTeam, player.strPosition].filter(Boolean).join(' · '),
        image: player.strThumb || player.strCutout || '',
        source: 'TheSportsDB',
      }))
    : [];
  const teams = teamResult.status === 'fulfilled'
    ? (teamResult.value.teams || [])
      .filter((team) => team.idTeam && team.strTeam && getSportId(team.strSport))
      .map((team) => {
        const league = team.strLeague?.startsWith('_No League') ? '' : team.strLeague;
        return {
          ...team,
          strLeague: league,
          id: `sportsdb-team-${team.idTeam}`,
          name: team.strTeam,
          sportId: getSportId(team.strSport),
          desc: [team.strSport, league].filter(Boolean).join(' · '),
          image: team.strBadge || team.strLogo || '',
          source: 'TheSportsDB',
        };
      })
    : [];
  const failedResult = [playerResult, teamResult].find((result) => result.status === 'rejected');
  const warning = failedResult
    ? failedResult.reason.status === 429
      ? 'The sports directory is rate limited; some matching results may be missing.'
      : 'Some matching results may be missing because a data source is unavailable.'
    : '';

  return Response.json({ players, teams, warning });
}
