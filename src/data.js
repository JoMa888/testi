export const sports = [
  { id: "all", name: "All sports", short: "All", count: "12.4k athletes" },
  { id: "golf", name: "Golf", short: "Golf", count: "2,840 athletes", leagues: ["PGA Tour", "DP World Tour", "LPGA", "LIV Golf", "Majors"] },
  { id: "hockey", name: "Ice hockey", short: "Hockey", count: "4,120 athletes", leagues: ["NHL", "SHL", "Liiga", "AHL", "IIHF"] },
  { id: "basketball", name: "Basketball", short: "Basketball", count: "3,680 athletes", leagues: ["NBA", "EuroLeague", "WNBA", "NCAA"] },
  { id: "football", name: "Football", short: "Football", count: "1,960 athletes", leagues: ["Premier League", "La Liga", "Serie A", "Bundesliga", "MLS"] },
  { id: "tennis", name: "Tennis", short: "Tennis", count: "1,240 athletes", leagues: ["ATP Tour", "WTA Tour", "Grand Slams"] },
  { id: "motorsport", name: "Motorsport", short: "Motorsport", count: "540 athletes", leagues: ["Formula 1", "WEC", "GT World Challenge", "IndyCar"] }
];

export const athletes = [
  { id: "scottie-scheffler", name: "Scottie Scheffler", sport: "golf", detail: "United States · 29 years", team: "PGA Tour", rank: "#1", score: "9.84", change: "+0.12", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&q=85", initials: "SS", stat: "4 wins this season", note: "Elite tee-to-green consistency with an exceptional approach game.", tags: ["World No. 1", "Major winner"] },
  { id: "matthew-tkachuk", name: "Matthew Tkachuk", sport: "hockey", detail: "United States · 28 years", team: "Florida Panthers", rank: "#19", score: "9.21", change: "+0.08", image: "https://images.unsplash.com/photo-1580748141549-71748dbe0c3c?w=900&q=85", initials: "MT", stat: "1.18 points per game", note: "High-impact winger combining playmaking, net-front presence and physicality.", tags: ["NHL", "Stanley Cup"] },
  { id: "shai-gilgeous-alexander", name: "Shai Gilgeous-Alexander", sport: "basketball", detail: "Canada · 27 years", team: "Oklahoma City Thunder", rank: "#2", score: "9.76", change: "+0.19", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900&q=85", initials: "SG", stat: "32.1 points per game", note: "High-efficiency shot creation and elite pressure at the rim.", tags: ["NBA", "MVP"] },
  { id: "lando-norris", name: "Lando Norris", sport: "motorsport", detail: "United Kingdom · 26 years", team: "McLaren", rank: "#4", score: "9.14", change: "+0.05", image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900&q=85", initials: "LN", stat: "3 podiums in last 5", note: "Strong one-lap pace with improving race execution.", tags: ["Formula 1", "Race winner"] },
  { id: "coco-gauff", name: "Coco Gauff", sport: "tennis", detail: "United States · 22 years", team: "WTA Tour", rank: "#3", score: "9.47", change: "+0.11", image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=900&q=85", initials: "CG", stat: "81% service games won", note: "Explosive movement and elite defensive-to-offensive transitions.", tags: ["WTA", "Grand Slam"] },
  { id: "erling-haaland", name: "Erling Haaland", sport: "football", detail: "Norway · 25 years", team: "Manchester City", rank: "#9", score: "9.61", change: "+0.03", image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=900&q=85", initials: "EH", stat: "0.91 goals per 90", note: "Elite penalty-box movement and high-value shot generation.", tags: ["Premier League", "Striker"] },
  { id: "ludvig-aberg", name: "Ludvig Åberg", sport: "golf", detail: "Sweden · 26 years", team: "PGA Tour", rank: "#8", score: "8.92", change: "+0.21", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=900&q=85", initials: "LÅ", stat: "70.1 scoring average", note: "Powerful ball-striker with a rising profile in elite events.", tags: ["PGA Tour", "Rising"] },
  { id: "macklin-celebrini", name: "Macklin Celebrini", sport: "hockey", detail: "Canada · 20 years", team: "San Jose Sharks", rank: "#71", score: "8.88", change: "+0.34", image: "https://images.unsplash.com/photo-1515703407324-5f753afd8be8?w=900&q=85", initials: "MC", stat: "1.06 points per game", note: "Young play-driver with advanced processing and transition skill.", tags: ["NHL", "Breakout"] }
];

export const stories = [
  { category: "GOLF", time: "24 min ago", title: "The next generation is reshaping the top of the world rankings", source: "The Athletic", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1000&q=85", sport: "golf" },
  { category: "HOCKEY", time: "1 hour ago", title: "What makes an elite two-way forward in the modern game?", source: "ESPN", image: "https://images.unsplash.com/photo-1580748141549-71748dbe0c3c?w=1000&q=85", sport: "hockey" },
  { category: "BASKETBALL", time: "3 hours ago", title: "The numbers behind the league's most efficient creators", source: "The Ringer", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000&q=85", sport: "basketball" }
];

export const events = [
  { name: "The Players Championship", sport: "Golf", tour: "PGA Tour", date: "Mar 12–15", status: "UPCOMING", venue: "TPC Sawgrass" },
  { name: "NHL regular season", sport: "Hockey", tour: "NHL", date: "Dec 03", status: "LIVE", venue: "Multiple venues" },
  { name: "Abu Dhabi Grand Prix", sport: "Motorsport", tour: "Formula 1", date: "Dec 05–07", status: "UPCOMING", venue: "Yas Marina Circuit" },
  { name: "ATP Finals", sport: "Tennis", tour: "ATP Tour", date: "Nov 15–22", status: "COMPLETE", venue: "Turin, Italy" }
];

export const sportLabel = (id) => sports.find((sport) => sport.id === id)?.name || id;
