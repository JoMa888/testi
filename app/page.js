'use client';
import { useState, useEffect } from 'react';

const SPORTS = [
  { id: 'golf', n: 'Golf', c: ['#0a7d4a', '#0b3d2b'], tours: [
    { n: 'Majors', f: ['Scottie Scheffler', 'Rory McIlroy', 'Jon Rahm', 'Xander Schauffele', 'Brooks Koepka'] },
    { n: 'PGA Tour', f: ['Collin Morikawa', 'Viktor Hovland', 'Wyndham Clark', 'Tony Finau', 'Justin Thomas'] },
    { n: 'LIV Golf', f: ['Bryson DeChambeau', 'Dustin Johnson', 'Cameron Smith', 'Joaquín Niemann'] }] },
  { id: 'basketball', n: 'Basketball', c: ['#d9480f', '#5c1f06'], tours: [
    { n: 'NBA', f: ['LeBron James', 'Stephen Curry', 'Nikola Jokić', 'Luka Dončić', 'Victor Wembanyama'] },
    { n: 'WNBA', f: ["A'ja Wilson", 'Caitlin Clark', 'Breanna Stewart'] }] },
  { id: 'hockey', n: 'Hockey', c: ['#0a60c9', '#06285a'], tours: [
    { n: 'NHL', f: ['Connor McDavid', 'Auston Matthews', 'Nathan MacKinnon', 'Leon Draisaitl', 'Sidney Crosby'] }] },
  { id: 'f1', n: 'Formula 1', c: ['#8e0f1a', '#2a0508'], tours: [
    { n: 'Drivers', f: ['Max Verstappen', 'Lewis Hamilton', 'Charles Leclerc', 'Lando Norris', 'Fernando Alonso'] }] },
  { id: 'gt3', n: 'GT3', c: ['#4b1d8f', '#1b0a3a'], tours: [
    { n: 'GT World Challenge', f: ['Raffaele Marciello', 'Maro Engel', 'Kelvin van der Linde', 'Mirko Bortolotti'] }] },
  { id: 'soccer', n: 'Football', c: ['#0b6b3a', '#04301a'], tours: [
    { n: 'Premier League', f: ['Erling Haaland', 'Mohamed Salah', 'Bukayo Saka', 'Cole Palmer'] },
    { n: 'La Liga', f: ['Kylian Mbappé', 'Jude Bellingham', 'Lamine Yamal', 'Vinícius Júnior'] }] },
  { id: 'tennis', n: 'Tennis', c: ['#6d8a00', '#2a3600'], tours: [
    { n: 'ATP', f: ['Novak Djokovic', 'Carlos Alcaraz', 'Jannik Sinner', 'Daniil Medvedev'] },
    { n: 'WTA', f: ['Iga Świątek', 'Aryna Sabalenka', 'Coco Gauff', 'Elena Rybakina'] }] },
  { id: 'nfl', n: 'American Football', c: ['#5c3d1e', '#24180b'], tours: [
    { n: 'NFL', f: ['Patrick Mahomes', 'Josh Allen (quarterback)', 'Lamar Jackson', 'Travis Kelce'] }] },
  { id: 'baseball', n: 'Baseball', c: ['#1d1a73', '#0a0833'], tours: [
    { n: 'MLB', f: ['Shohei Ohtani', 'Aaron Judge', 'Mookie Betts', 'Juan Soto'] }] },
  { id: 'mma', n: 'MMA', c: ['#8a0f35', '#2e0414'], tours: [
    { n: 'UFC', f: ['Jon Jones', 'Islam Makhachev', 'Conor McGregor', 'Alex Pereira'] }] },
];
const api = async (u) => { try { const r = await fetch(u); return await r.json(); } catch { return { players: [], error: true }; } };
const byTitles = (l) => api('/api/players?titles=' + encodeURIComponent(l.join('|')));
const Pic = ({ p, cls }) => p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <div className="ph0" style={{ background: 'linear-gradient(135deg,#0071e3,#7d5cff)' }}>{p.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>;

export default function App() {
  const [view, setView] = useState('home');
  const [sp, setSp] = useState(SPORTS[0]);
  const [ti, setTi] = useState(0);
  const [tab, setTab] = useState('Overview');
  const [feat, setFeat] = useState(null);
  const [news, setNews] = useState(null);
  const [covers, setCovers] = useState({});
  const [q, setQ] = useState('');
  const [res, setRes] = useState(null);
  const [fol, setFol] = useState([]);
  const [sel, setSel] = useState(null);
  const [ptab, setPtab] = useState('Profile');
  const [sdb, setSdb] = useState(null);
  const [ai, setAi] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { try { setFol(JSON.parse(localStorage.getItem('sl-fol') || '[]')); } catch {}
    byTitles(SPORTS.map((s) => s.tours[0].f[0])).then((d) => { const m = {}; SPORTS.forEach((s) => { const p = d.players.find((x) => x.name.toLowerCase().startsWith(s.tours[0].f[0].split(' ')[0].toLowerCase())); if (p) m[s.id] = p; }); setCovers(m); }); }, []);
  useEffect(() => {
    if (view !== 'sport') return;
    setFeat(null); setNews(null);
    byTitles(sp.tours[ti].f).then((d) => setFeat(d));
    api('/api/news?q=' + encodeURIComponent(sp.tours[ti].n + ' ' + sp.n)).then((d) => setNews(d.items || []));
  }, [view, sp, ti]);
  useEffect(() => { const t = setTimeout(async () => { if (q.trim().length < 3) return setRes(null); setRes(await api('/api/players?q=' + encodeURIComponent(q))); }, 350); return () => clearTimeout(t); }, [q]);

  const save = (l) => { setFol(l); try { localStorage.setItem('sl-fol', JSON.stringify(l)); } catch {} };
  const isF = (p) => fol.some((x) => x.id === p.id);
  const toggle = (p) => save(isF(p) ? fol.filter((x) => x.id !== p.id) : [...fol, p]);
  const open = (p) => { setSel(p); setPtab('Profile'); setAi(''); setSdb(null); };
  const goSport = (s) => { setSp(s); setTi(0); setTab('Overview'); setView('sport'); window.scrollTo(0, 0); };
  const pickTab = async (t) => { setPtab(t); if (t === 'Scouting' && !sdb) { const d = await api('/api/search?q=' + encodeURIComponent(sel.name)); setSdb(d.players?.[0] || {}); } };
  const summarize = async () => { setBusy(true); const r = await fetch('/api/summary', { method: 'POST', body: JSON.stringify({ player: sel, sdb }) }); setAi(await r.json()); setBusy(false); };

  const Card = ({ p }) => (<div className="card" onClick={() => open(p)}><Pic p={p} /><div><b>{p.name}</b><div className="mu">{p.desc}{isF(p) ? ' · Following' : ''}</div></div></div>);
  const Grid = ({ d, empty }) => {
    if (!d) return <div className="grid">{[1, 2, 3, 4].map((i) => <div key={i} className="sk" />)}</div>;
    if (d.error) return <p className="err">Couldn’t reach the data source. Check your internet connection and refresh.</p>;
    const l = d.players || d;
    return l.length ? <div className="grid">{l.map((p) => <Card key={p.id} p={p} />)}</div> : <p className="mu">{empty}</p>;
  };
  const News = () => !news ? <p className="mu">Loading headlines…</p> : !news.length ? <p className="mu">No headlines available right now.</p> : (
    <div className="news">{news.map((n, i) => (<a key={i} href={n.link} target="_blank" rel="noreferrer"><i style={{ background: `linear-gradient(135deg,${sp.c[0]},${sp.c[1]})`, opacity: 1 - (i % 3) * 0.12 }} /><div><small>{n.source} · {n.date.slice(0, 16)}</small><br /><b>{n.title}</b></div></a>))}</div>);
  const row = (k, v) => v ? <tr key={k}><td>{k}</td><td>{v}</td></tr> : null;
  const faces = (feat?.players || []).filter((p) => p.image).slice(0, 4);

  return (<>
    <nav><div className="in">
      <b onClick={() => setView('home')}>Sidelyn</b>
      <button className={'lk' + (view === 'home' ? ' on' : '')} onClick={() => setView('home')}>Discover</button>
      <button className={'lk' + (view === 'fol' ? ' on' : '')} onClick={() => setView('fol')}>Following{fol.length ? ` (${fol.length})` : ''}</button>
    </div></nav>
    <main>
      {view === 'home' && (<>
        <h1>Every player.<br />One place.</h1>
        <p className="mu">Follow athletes across every major sport, from established stars to rising names.</p>
        <input placeholder="Search any athlete" value={q} onChange={(e) => setQ(e.target.value)} />
        {q.trim().length >= 3 && (<><h2>Results</h2><Grid d={res} empty="No athletes found." /></>)}
        <h2>Your following</h2><Grid d={fol} empty="Open a sport or search an athlete, then tap Follow." />
        <h2>Browse sports</h2>
        <div className="sports">{SPORTS.map((s) => <div key={s.id} className="sc" style={{ backgroundImage: covers[s.id]?.image ? `url(${covers[s.id].image}),linear-gradient(145deg,${s.c[0]},${s.c[1]})` : `linear-gradient(145deg,${s.c[0]},${s.c[1]})` }} onClick={() => goSport(s)}><span>{s.n}</span><small>{s.tours.map((t) => t.n).slice(0, 2).join(' · ')}</small></div>)}</div>
      </>)}
      {view === 'fol' && (<><h1 style={{ fontSize: 44 }}>Following</h1><Grid d={fol} empty="You’re not following anyone yet." /></>)}
      {view === 'sport' && (<>
        <div className="hero" style={{ background: `linear-gradient(135deg,${sp.c[0]},${sp.c[1]})` }}><div><h1>{sp.n}</h1><p>{sp.tours[ti].n}</p></div><div className="ph">{faces.map((p) => <img key={p.id} src={p.image} alt="" />)}</div></div>
        <div className="seg">{sp.tours.map((t, i) => <button key={t.n} className={i === ti ? 'on' : ''} onClick={() => setTi(i)}>{t.n}</button>)}</div>
        <div className="seg">{['Overview', 'Players', 'News'].map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
        {tab !== 'News' && (<><h2>{tab === 'Players' ? 'All players' : 'Featured players'}</h2><Grid d={feat} empty="No players found for this tour." /></>)}
        {tab !== 'Players' && (<><h2>Latest news</h2><News /></>)}
      </>)}
      {sel && (<div className="ov" onClick={() => setSel(null)}><div className="md" onClick={(e) => e.stopPropagation()}>
        {sel.image && <img src={sel.image} alt={sel.name} style={{ objectPosition: 'top' }} />}
        <h2 style={{ margin: '16px 0 4px' }}>{sel.name}</h2>
        <p className="mu" style={{ margin: 0 }}>{sel.desc}</p>
        <button className={'btn' + (isF(sel) ? ' o' : '')} style={{ margin: '14px 0' }} onClick={() => toggle(sel)}>{isF(sel) ? 'Following ✓' : 'Follow'}</button>
        <div><div className="seg" style={{ marginTop: 0 }}>{['Profile', 'Scouting', 'AI summary'].map((t) => <button key={t} className={t === ptab ? 'on' : ''} onClick={() => pickTab(t)}>{t}</button>)}</div></div>
        {ptab === 'Profile' && (<><p className="mu">{sel.extract || 'No biography available.'}</p><a href={sel.url} target="_blank" rel="noreferrer">Source: Wikipedia</a></>)}
        {ptab === 'Scouting' && (!sdb ? <p className="mu">Loading…</p> : <><table><tbody>{row('Team', sdb.strTeam)}{row('Position', sdb.strPosition)}{row('Nationality', sdb.strNationality)}{row('Born', sdb.dateBorn)}{row('Height', sdb.strHeight)}{row('Weight', sdb.strWeight)}{row('Status', sdb.strStatus)}{row('Signed', sdb.dateSigned)}{row('Wage', sdb.strWage)}</tbody></table>{!Object.keys(sdb).length && <p className="mu">No additional data found for this player.</p>}<p className="mu">Performance statistics connect here through a stats provider.</p></>)}
        {ptab === 'AI summary' && (<><button className="btn o" onClick={summarize}>{busy ? 'Working…' : 'Generate summary'}</button>{ai && <><p>{ai.summary}</p>{ai.basic && <p className="mu">Basic summary. Add an Anthropic API key for full AI summaries.</p>}</>}</>)}
      </div></div>)}
    </main></>);
}
