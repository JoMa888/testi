'use client';

import { useEffect, useMemo, useState } from 'react';

// Homepage order is intentionally broad/global discovery order, not user preference.
const SPORTS = [
  { id: 'soccer', name: 'Soccer', short: 'The world’s game', image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'Premier League', players: ['Erling Haaland', 'Mohamed Salah', 'Bukayo Saka', 'Cole Palmer'] }, { name: 'La Liga', players: ['Kylian Mbappé', 'Jude Bellingham', 'Lamine Yamal'] }, { name: 'Bundesliga', players: ['Harry Kane', 'Jamal Musiala'] }] },
  { id: 'basketball', name: 'Basketball', short: 'The game above the rim', image: 'https://images.unsplash.com/photo-1585032083927-c7b26d6c1d07?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'NBA', players: ['LeBron James', 'Stephen Curry', 'Nikola Jokić', 'Luka Dončić'] }, { name: 'WNBA', players: ["A’ja Wilson", 'Caitlin Clark', 'Breanna Stewart'] }] },
  { id: 'f1', name: 'Formula 1', short: 'Every second matters', image: 'https://images.unsplash.com/photo-1774487672107-f7111d659a02?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'Formula 1', players: ['Max Verstappen', 'Lewis Hamilton', 'Charles Leclerc', 'Lando Norris', 'Oscar Piastri', 'Fernando Alonso'] }] },
  { id: 'hockey', name: 'Hockey', short: 'Fast, physical, relentless', image: 'https://images.unsplash.com/photo-1545471977-94cac22e71ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'NHL', players: ['Connor McDavid', 'Auston Matthews', 'Nathan MacKinnon', 'Leon Draisaitl', 'Sidney Crosby'] }, { name: 'Liiga', players: ['Mikko Rantanen', 'Sebastian Aho', 'Aleksander Barkov'] }] },
  { id: 'golf', name: 'Golf', short: 'Precision under pressure', image: 'https://images.unsplash.com/photo-1593282153762-a41e3cceb06c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'PGA Tour', players: ['Scottie Scheffler', 'Rory McIlroy', 'Collin Morikawa', 'Viktor Hovland', 'Ludvig Åberg'] }, { name: 'Majors', players: ['Jon Rahm', 'Xander Schauffele', 'Brooks Koepka'] }, { name: 'LIV Golf', players: ['Bryson DeChambeau', 'Dustin Johnson', 'Cameron Smith'] }] },
  { id: 'tennis', name: 'Tennis', short: 'One court. One winner.', image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'ATP', players: ['Novak Djokovic', 'Carlos Alcaraz', 'Jannik Sinner'] }, { name: 'WTA', players: ['Iga Świątek', 'Aryna Sabalenka', 'Coco Gauff'] }] },
  { id: 'american-football', name: 'American football', short: 'Strategy meets power', image: 'https://images.unsplash.com/photo-1537882111161-c3379a777c8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', leagues: [{ name: 'NFL', players: ['Patrick Mahomes', 'Josh Allen', 'Lamar Jackson'] }] },
];

const api = async (url, options) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Request failed');
    return await response.json();
  } catch {
    return { players: [], items: [], error: true };
  }
};

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function PlayerAvatar({ player, large = false }) {
  return player?.image
    ? <img className={large ? 'player-avatar player-avatar-large' : 'player-avatar'} src={player.image} alt={`${player.name} portrait`} loading="lazy" />
    : <div className={large ? 'player-avatar player-avatar-large avatar-fallback' : 'player-avatar avatar-fallback'} aria-label={`${player?.name || 'Player'} initials`}>{initials(player?.name)}</div>;
}

export default function HomePage() {
  const [view, setView] = useState('overview');
  const [sportId, setSportId] = useState('soccer');
  const [leagueIndex, setLeagueIndex] = useState(null);
  const [sportPlayers, setSportPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchBusy, setSearchBusy] = useState(false);
  const [playersBusy, setPlayersBusy] = useState(false);
  const [following, setFollowing] = useState([]);
  const [selected, setSelected] = useState(null);
  const [playerTab, setPlayerTab] = useState('overview');
  const [sportsDbPlayer, setSportsDbPlayer] = useState(null);
  const [summary, setSummary] = useState('');
  const [summaryBusy, setSummaryBusy] = useState(false);
  const [news, setNews] = useState([]);
  const [notice, setNotice] = useState('');
  const [showAllSports, setShowAllSports] = useState(false);

  const currentSport = SPORTS.find((sport) => sport.id === sportId) || SPORTS[0];
  const currentLeague = leagueIndex === null ? null : currentSport.leagues[leagueIndex];
  const currentPlayers = currentLeague
    ? currentLeague.players
    : [...new Set(currentSport.leagues.flatMap((league) => league.players))];
  const currentCoverageName = currentLeague?.name || currentSport.name;
  const followedIds = new Set(following.map((player) => player.id));
  const followedSports = useMemo(() => {
    const ids = new Set(following.map((player) => player.sportId).filter(Boolean));
    return SPORTS.filter((sport) => ids.has(sport.id));
  }, [following]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sidelyn-following') || '[]');
      const migrated = saved.map((player) => ({ ...player, sportId: player.sportId || SPORTS.find((sport) => sport.leagues.some((league) => league.players.some((name) => name.toLowerCase() === String(player.name || '').toLowerCase())))?.id || null }));
      setFollowing(migrated);
      localStorage.setItem('sidelyn-following', JSON.stringify(migrated));
    } catch { setFollowing([]); }
  }, []);

  useEffect(() => {
    let active = true;
    const query = search.trim();
    if (query.length < 3) {
      setSearchResults([]);
      setSearchBusy(false);
      return () => { active = false; };
    }
    setSearchBusy(true);
    const timer = setTimeout(async () => {
      const data = await api(`/api/players?q=${encodeURIComponent(query)}`);
      if (!active) return;
      setSearchResults((data.players || []).map((player) => ({
        ...player,
        sportId: SPORTS.find((sport) => sport.leagues.some((league) => league.players.some((name) => name.toLowerCase() === player.name.toLowerCase())))?.id || null,
      })));
      setSearchBusy(false);
    }, 300);
    return () => { active = false; clearTimeout(timer); };
  }, [search]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setSportPlayers([]);
      setPlayersBusy(true);
      const data = await api(`/api/players?titles=${encodeURIComponent(currentPlayers.join('|'))}`);
      if (active) {
        setSportPlayers((data.players || []).map((player) => ({ ...player, sportId: currentSport.id })));
        setPlayersBusy(false);
      }
      if (view === 'explore') {
        const headlines = await api(`/api/news?q=${encodeURIComponent(currentLeague ? `${currentLeague.name} ${currentSport.name}` : currentSport.name)}`);
        if (active) setNews(headlines.items || []);
      }
    };
    load();
    return () => { active = false; };
  }, [currentSport.id, leagueIndex, view]);

  useEffect(() => {
    if (view !== 'overview') return;
    let active = true;
    api('/api/news?q=sports').then((data) => { if (active) setNews(data.items || []); });
    return () => { active = false; };
  }, [view]);

  useEffect(() => {
    if (!selected) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  function navigate(nextView) {
    setView(nextView);
    setNotice('');
    setSearch('');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function chooseSport(id) {
    setSportId(id);
    setLeagueIndex(null);
    setView('explore');
    setSearch('');
    setNotice('');
  }

  function toggleFollow(player) {
    const taggedPlayer = { ...player, sportId: player.sportId || null };
    setFollowing((current) => {
      const exists = current.some((item) => item.id === taggedPlayer.id);
      const next = exists ? current.filter((item) => item.id !== taggedPlayer.id) : [...current, taggedPlayer];
      try { localStorage.setItem('sidelyn-following', JSON.stringify(next)); } catch {}
      return next;
    });
  }

  async function openPlayer(player) {
    setSelected(player);
    setPlayerTab('overview');
    setSportsDbPlayer(null);
    setSummary('');
    const result = await api(`/api/search?q=${encodeURIComponent(player.name)}`);
    setSportsDbPlayer(result.players?.[0] || null);
  }

  async function generateSummary() {
    if (!selected) return;
    setSummaryBusy(true);
    const result = await api('/api/summary', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ player: selected, sdb: sportsDbPlayer }),
    });
    setSummary(result.summary || 'There is not enough source information to create a summary.');
    setSummaryBusy(false);
  }

  const displayedPlayers = view === 'following' ? following : sportPlayers;
  const featuredSports = SPORTS.slice(0, 5);
  const additionalSports = SPORTS.slice(5);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => navigate('overview')} aria-label="Sidelyn home"><span className="brand-mark">S</span><span>sidelyn</span></button>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <button className={view === 'overview' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('overview')}><span>⌂</span>Overview</button>
          <button className={view === 'explore' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('explore')}><span>⌕</span>Explore</button>
          <button className={view === 'following' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('following')}><span>♡</span>Following <span className="nav-count">{following.length}</span></button>
        </nav>
        <div className="sidebar-label sports-label">FOLLOWED SPORTS</div>
        <nav className="sport-nav" aria-label="Your followed sports">
          {followedSports.length ? followedSports.map((sport) => <button key={sport.id} className={view === 'explore' && sport.id === sportId ? 'sport-nav-item selected' : 'sport-nav-item'} onClick={() => chooseSport(sport.id)}><span className={`sport-dot dot-${sport.id}`} />{sport.name}</button>) : <p className="no-followed-sports">Sports you follow will appear here when you follow an athlete.</p>}
        </nav>
        <div className="sidebar-bottom"><div className="plan-card"><span className="plan-kicker">SIDELYN FREE</span><strong>Follow the players you care about.</strong><p>Your personal sports world starts here.</p><button onClick={() => setNotice('Pro accounts are planned. No payment is collected in this preview.')}>Explore plans <span>→</span></button></div><div className="sidebar-foot">A clearer view of sport.</div></div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb"><span>Sidelyn</span><span className="crumb-separator">/</span><strong>{view === 'overview' ? 'Home' : view === 'following' ? 'Following' : 'Explore'}</strong></div>
          <div className="global-search"><span aria-hidden="true">⌕</span><input aria-label="Search athletes" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search athletes, teams and competitions" />{search && <button onClick={() => setSearch('')} aria-label="Clear search">×</button>}</div>
          <div className="account-chip"><span className="account-avatar">G</span><span>Guest</span></div>
        </header>

        <main className="page-content">
          {notice && <div className="notice" role="status">{notice}</div>}
          {search.trim().length >= 3 ? <section className="page-section"><div className="eyebrow">SEARCH SIDELYN</div><h1>Find an athlete</h1><p className="page-lead">Search results from the connected player information source.</p><PlayerGrid players={searchResults} following={followedIds} onOpen={openPlayer} onFollow={toggleFollow} loading={searchBusy} empty="No matching athletes found. Try another name." /></section> : null}

          {!search.trim() && view === 'overview' && <>
            <section className="home-intro">
              <div className="eyebrow">WELCOME TO SIDELYN</div>
              <h1>See the game<br /><span>differently.</span></h1>
              <p>Discover the athletes, stories and numbers behind the sports you love.</p>
            </section>

            <section className="home-sports" aria-labelledby="sports-heading">
              <div className="section-heading"><div><div className="eyebrow">FIND YOUR GAME</div><h2 id="sports-heading">What are you into?</h2></div><span className="section-aside">Explore athletes across the world of sport</span></div>
              <div className="home-sport-grid">{featuredSports.map((sport, index) => <button key={sport.id} className={`home-sport-card home-sport-${sport.id}`} onClick={() => chooseSport(sport.id)} style={{ '--sport-image': `url("${sport.image}")` }}><span className="home-sport-number">0{index + 1}</span><span className="home-sport-bottom"><strong>{sport.name}</strong><small>{sport.short}</small></span><span className="home-sport-arrow">↗</span></button>)}</div>
              <div className="all-sports-row"><button className="all-sports-button" onClick={() => setShowAllSports((value) => !value)} aria-expanded={showAllSports}>{showAllSports ? 'Show featured sports' : 'Explore all sports'} <span>{showAllSports ? '↑' : '→'}</span></button><span>More sports, more stories, more to discover.</span></div>
              {showAllSports && <div className="additional-sports">{additionalSports.map((sport) => <button key={sport.id} className="additional-sport" onClick={() => chooseSport(sport.id)}><span className={`sport-dot dot-${sport.id}`} /><strong>{sport.name}</strong><span>Explore <b>↗</b></span></button>)}</div>}
            </section>

            <section className="home-about">
              <div className="home-about-copy"><div className="eyebrow">A NEW WAY TO FOLLOW SPORT</div><h2>More than scores.<br /><span>A better perspective.</span></h2><p>Sidelyn brings athlete profiles, performance information and thoughtful analysis together in one place. Whether you follow one team or five different sports, it helps you get closer to the details that make the game interesting.</p><button className="text-button" onClick={() => navigate('explore')}>Start exploring <span>→</span></button></div>
              <div className="about-points"><div><span>01</span><strong>Discover</strong><p>Find athletes and competitions across the sports you follow.</p></div><div><span>02</span><strong>Understand</strong><p>Make sense of player information with clear context.</p></div><div><span>03</span><strong>Keep up</strong><p>Build your own list of athletes worth watching.</p></div></div>
            </section>

            <section className="home-news"><div className="section-heading"><div><div className="eyebrow">AROUND THE SPORTING WORLD</div><h2>Latest stories</h2></div><span className="section-aside">Headlines from external publishers</span></div>{news.length ? <div className="home-news-grid">{news.slice(0, 3).map((item, index) => <a className="home-news-card" key={`${item.link}-${index}`} href={item.link} target="_blank" rel="noreferrer"><div className={`home-news-image news-image-${index % 3}`} style={item.image ? { backgroundImage: `linear-gradient(180deg,rgba(10,22,14,.2),rgba(10,22,14,.04)), url("${item.image}")` } : undefined}><span>SPORTS NEWS</span></div><div className="home-news-copy"><small>{item.source || 'News source'}{item.date ? ` · ${new Date(item.date).toLocaleDateString()}` : ''}</small><strong>{item.title}</strong><span>Read story ↗</span></div></a>)}</div> : <div className="news-empty">Sports headlines will appear here when the news feed is available.</div>}</section>
          </>}

          {!search.trim() && view === 'explore' && <section className="page-section"><div className="eyebrow">THE PLAYER DIRECTORY</div><h1>Explore <span>sports.</span></h1><p className="page-lead">Choose a sport to see its overall coverage, or select a league to focus your view.</p><div className="sport-filter-row">{SPORTS.map((sport) => <button key={sport.id} className={sport.id === sportId ? 'filter-chip active' : 'filter-chip'} onClick={() => chooseSport(sport.id)}>{sport.name}</button>)}</div>{currentSport.leagues.length > 1 && <div className="league-selector"><div className="section-heading"><div><div className="eyebrow">PERSONALIZE YOUR VIEW</div><h2>Choose a league to follow</h2></div><span className="section-aside">Or keep the full {currentSport.name} overview</span></div><div className="league-card-grid"><button type="button" className={leagueIndex === null ? 'league-card active' : 'league-card'} aria-pressed={leagueIndex === null} onClick={() => setLeagueIndex(null)}><span className="league-card-tag">ALL</span><strong>All {currentSport.name}</strong><small>Overall coverage across {currentSport.leagues.length} leagues</small><span className="league-card-arrow">↗</span></button>{currentSport.leagues.map((league, index) => <button type="button" key={league.name} className={leagueIndex === index ? 'league-card active' : 'league-card'} aria-pressed={leagueIndex === index} onClick={() => setLeagueIndex(index)}><span className="league-card-tag">LEAGUE</span><strong>{league.name}</strong><small>{league.players.length} featured athletes</small><span className="league-card-arrow">↗</span></button>)}</div></div>}<div className="section-heading results-heading"><div><div className="eyebrow">{currentSport.name.toUpperCase()} · {currentCoverageName.toUpperCase()}</div><h2>Athletes</h2></div><span className="result-note">{playersBusy ? 'Loading athletes…' : `${sportPlayers.length} results`}</span></div><PlayerGrid players={displayedPlayers} following={followedIds} onOpen={openPlayer} onFollow={toggleFollow} loading={playersBusy} empty={`No player information was returned for ${currentCoverageName}.`} />{news.length > 0 && <div className="news-block"><div className="section-heading"><div><div className="eyebrow">LATEST HEADLINES</div><h2>{currentCoverageName} news and stories</h2></div></div><div className="news-list">{news.slice(0, 5).map((item, index) => <a key={`${item.link}-${index}`} href={item.link} target="_blank" rel="noreferrer"><span className="news-number">0{index + 1}</span><span className="news-title">{item.title}</span><span className="news-source">{item.source || 'News source'} ↗</span></a>)}</div></div>}</section>}

          {!search.trim() && view === 'following' && <section className="page-section"><div className="eyebrow">YOUR PERSONAL PLAYER LIST</div><h1>Following<span>.</span></h1><p className="page-lead">A simple place to keep the athletes you want to check in on.</p>{following.length ? <PlayerGrid players={following} following={followedIds} onOpen={openPlayer} onFollow={toggleFollow} /> : <div className="empty-panel"><div className="empty-icon">♡</div><div><strong>You’re not following anyone yet</strong><p>Explore a sport, open an athlete profile and select Follow to add them here.</p></div><button className="button button-secondary" onClick={() => navigate('explore')}>Explore athletes</button></div>}</section>}

          <footer className="page-footer"><span>SIDELYN</span><span>Player information and images are supplied by external sources. Statistics are shown only when a verified sports statistics provider is connected.</span></footer>
        </main>
      </div>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="player-modal" role="dialog" aria-modal="true" aria-labelledby="player-name"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close player profile">×</button><div className="profile-top"><PlayerAvatar player={selected} large /><div className="profile-heading"><div className="eyebrow">ATHLETE PROFILE</div><h2 id="player-name">{selected.name}</h2><p>{selected.desc || 'Player information from Wikipedia'}</p><button className={followedIds.has(selected.id) ? 'button button-secondary' : 'button button-primary'} onClick={() => toggleFollow(selected)}>{followedIds.has(selected.id) ? 'Following ✓' : '＋ Follow athlete'}</button></div></div><div className="profile-tabs"><button className={playerTab === 'overview' ? 'selected' : ''} onClick={() => setPlayerTab('overview')}>Overview</button><button className={playerTab === 'details' ? 'selected' : ''} onClick={() => setPlayerTab('details')}>Player details</button><button className={playerTab === 'analysis' ? 'selected' : ''} onClick={() => setPlayerTab('analysis')}>AI overview</button></div>{playerTab === 'overview' && <div className="profile-content"><h3>About {selected.name}</h3><p>{selected.extract || 'A biography is not available from the current source.'}</p>{selected.url && <a className="source-link" href={selected.url} target="_blank" rel="noreferrer">Read source biography ↗</a>}<div className="data-note">Performance statistics are not connected for this athlete yet. We’ll show them here once a verified sports statistics provider is integrated.</div></div>}{playerTab === 'details' && <div className="profile-content">{sportsDbPlayer ? <><h3>Available player details</h3><dl className="detail-list">{[['Team', sportsDbPlayer.strTeam], ['Position', sportsDbPlayer.strPosition], ['Nationality', sportsDbPlayer.strNationality], ['Date of birth', sportsDbPlayer.dateBorn], ['Height', sportsDbPlayer.strHeight], ['Weight', sportsDbPlayer.strWeight]].filter((entry) => entry[1]).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></> : <p>No additional player details were returned by TheSportsDB. This does not mean the athlete has no recorded information.</p>}</div>}{playerTab === 'analysis' && <div className="profile-content"><div className="analysis-label">BIOGRAPHY-BASED PREVIEW</div><h3>AI player overview</h3><p>This preview uses available biographical information only. It does not evaluate form, skill or performance statistics.</p><button className="button button-primary" onClick={generateSummary} disabled={summaryBusy}>{summaryBusy ? 'Preparing overview…' : 'Generate overview'}</button>{summary && <div className="generated-summary">{summary}</div>}</div>}</section></div>}
    </div>
  );
}

function PlayerGrid({ players, following, onOpen, onFollow, empty, loading = false }) {
  if (loading) return <div className="empty-results loading-results" role="status"><span className="loading-dot" />Finding athletes…</div>;
  if (!players || players.length === 0) return <div className="empty-results">{empty}</div>;
  return <div className="player-grid">{players.map((player) => <article className="player-card" key={player.id}><button className="player-card-main" onClick={() => onOpen(player)}><PlayerAvatar player={player} /><span className="player-card-copy"><strong>{player.name}</strong><small>{player.desc || 'Player profile'}</small></span><span className="player-arrow">↗</span></button><div className="player-card-footer"><span>ATHLETE</span><button className={following.has(player.id) ? 'follow-control following' : 'follow-control'} onClick={() => onFollow(player)}>{following.has(player.id) ? 'Following ✓' : '+ Follow'}</button></div></article>)}</div>;
}
