import React, { useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, CloudSun, Flame, Github, Headphones, Radio, Rss, Timer, Waves } from "lucide-react";
import { skillRows } from "./data";

const GITHUB = "https://api.github.com";
const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const setupItems = [
  ["Now Playing Deck", "Spotify playback requires an account connection.", Headphones],
  ["Latest Blog / RSS Feed", "Add a public RSS feed URL to activate this panel.", Rss],
  ["Live City Weather Window", "Choose a city before publishing a weather location.", CloudSun],
  ["WakaTime Weekly Radar", "Connect a WakaTime API key to show verified coding time.", Timer],
  ["Spotify Live Vinyl", "Spotify OAuth is required for live track metadata.", Radio],
  ["Commit Streak Flame", "Accurate streak data requires authenticated contribution access.", Flame],
];

function timeAgo(value) {
  const minutes = Math.max(1, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 60) return minutes + "m ago";
  if (minutes < 1440) return Math.floor(minutes / 60) + "h ago";
  return Math.floor(minutes / 1440) + "d ago";
}
function readableEvent(event) {
  const type = event.type || "Activity";
  if (type === "PushEvent") return "Pushed code";
  if (type === "PullRequestEvent") return "Worked on a pull request";
  if (type === "IssuesEvent") return "Updated an issue";
  if (type === "CreateEvent") return "Created a branch or repository";
  if (type === "WatchEvent") return "Starred a repository";
  if (type === "ForkEvent") return "Forked a repository";
  return type.replace("Event", "").replace(/([A-Z])/g, " $1").trim();
}

function WidgetCard({ className = "", title, eyebrow, children, wide = false }) {
  return <article className={`profile-widget ${wide ? "profile-widget-wide" : ""} ${className}`}>
    <div className="profile-widget-head"><span>{eyebrow || "SJAH / WIDGET"}</span><b>{title}</b></div>
    {children}
  </article>;
}

export default function ProfileWidgets() {
  const [profile, setProfile] = useState(null);
  const [events, setEvents] = useState([]);
  const [apiState, setApiState] = useState("loading");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(GITHUB + "/users/jouzia").then(r => { if (!r.ok) throw new Error("GitHub profile unavailable"); return r.json(); }),
      fetch(GITHUB + "/users/jouzia/events/public?per_page=100").then(r => { if (!r.ok) throw new Error("GitHub activity unavailable"); return r.json(); })
    ]).then(([p, e]) => {
      if (!active) return;
      setProfile(p);
      setEvents(Array.isArray(e) ? e : []);
      setApiState("ready");
    }).catch(() => { if (active) setApiState("limited"); });
    return () => { active = false; };
  }, []);

  const rhythm = useMemo(() => {
    const counts = Array(7).fill(0);
    events.forEach(event => {
      const day = (new Date(event.created_at).getDay() + 6) % 7;
      counts[day] += 1;
    });
    return counts;
  }, [events]);
  const maxRhythm = Math.max(1, ...rhythm);
  const recent = events.slice(0, 5);
  const skills = skillRows.flatMap(row => row[1]).slice(0, 12);

  return <section className="profile-lab section" id="profile-lab">
    <div className="wrap wide">
      <div className="section-marker"><span>03</span><i />PROFILE LAB / LIVE SYSTEMS</div>
      <div className="section-title-line profile-lab-title">
        <h2>Signals, systems<br /><span>& little details.</span></h2>
        <p>A collection of profile widgets: live public GitHub data, animated visual elements, and clearly labelled integrations that need an account connection.</p>
      </div>

      <div className="profile-widget-grid">
        <WidgetCard title="Live GitHub Stats" eyebrow="13 / PUBLIC API" className="widget-stats">
          <div className="widget-stat-grid">
            <div><strong>{profile?.public_repos ?? "—"}</strong><span>PUBLIC REPOS</span></div>
            <div><strong>{profile?.followers ?? "—"}</strong><span>FOLLOWERS</span></div>
            <div><strong>{profile?.public_gists ?? "—"}</strong><span>PUBLIC GISTS</span></div>
          </div>
          <p className="widget-foot">{apiState === "ready" ? "Fetched from the GitHub public API." : apiState === "limited" ? "GitHub API temporarily unavailable." : "Loading public GitHub profile…"}</p>
        </WidgetCard>

        <WidgetCard title="Desk Companion Trio" eyebrow="01 / ANIMATED">
          <img className="workbench-widget-image" src="/assets/workbench-scene.svg" alt="Animated SJAH coding desk with monitor, coffee and plant" />
          <div className="pixel-companion" aria-label="Animated blue pixel companion"><i /><i /><i /><i /><b /><span /></div>
          <p className="widget-copy">A tiny companion for the build process.</p>
        </WidgetCard>

        <WidgetCard title="Developer Status Pass" eyebrow="03 / CURRENT FOCUS">
          <div className="status-pass"><span className="status-led" /> AVAILABLE FOR RESEARCH & ENGINEERING <strong>BUILDING / EVALUATING</strong><small>AI systems · reproducible experiments · full-stack software</small></div>
        </WidgetCard>

        <WidgetCard title="Themed Skill Dock" eyebrow="04 / TOOLKIT" wide>
          <div className="skill-dock">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </WidgetCard>

        <WidgetCard title="Manifesto Banner" eyebrow="05 / PRINCIPLES" wide>
          <div className="manifesto-banner"><span>01 — 03</span><strong>Evidence before claims.<br />Systems before spectacle.</strong><small>Build carefully. Measure honestly. Document the limits.</small></div>
        </WidgetCard>

        <WidgetCard title="Hero Corner Sticker" eyebrow="06 / BRAND">
          <div className="brand-sticker"><img src="/assets/sjah-emblem.webp" alt="Original SJAH gold monogram emblem" /><span>SHAIK JOUZIA AFREEN H / SJAH</span></div>
        </WidgetCard>

        <WidgetCard title="Animated Runway Strip" eyebrow="07 / MOTION">
          <div className="runway-strip"><div>RESEARCH • ENGINEERING • APPLIED AI • SYSTEMS • </div><div>RESEARCH • ENGINEERING • APPLIED AI • SYSTEMS • </div></div>
          <p className="widget-foot">Continuous marquee · reduced-motion aware.</p>
        </WidgetCard>

        <WidgetCard title="Mini Bento Tiles" eyebrow="08 / WORK SNAPSHOT">
          <div className="mini-bento"><div><strong>RAG</strong><span>ROBUSTNESS</span></div><div><strong>LLM</strong><span>ROUTING</span></div><div><strong>AI × WATER</strong><span>SUSTAINABILITY</span></div><div><strong>BUILD</strong><span>ENGINEERING</span></div></div>
        </WidgetCard>

        <WidgetCard title="Mechanical Keycap Rig" eyebrow="09 / KEYBOARD">
          <div className="keycap-rig"><span>CTRL</span><span>ALT</span><span>⌘</span><span className="keycap-blue">BUILD</span><span>↵</span></div>
          <p className="widget-copy">From question to experiment to implementation.</p>
        </WidgetCard>

        <WidgetCard title="Split-Flap Departure Board" eyebrow="10 / WORK QUEUE" wide>
          <div className="departure-board"><div><b>RAG ROBUSTNESS</b><span>APPENDED-CONTEXT STUDY</span><strong>PUBLISHED</strong></div><div><b>LLM ROUTING</b><span>COST–ACCURACY EVALUATION</span><strong>PUBLISHED</strong></div><div><b>WASTE HEAT → WATER</b><span>DCMD MODEL SENSITIVITY</span><strong>PUBLISHED</strong></div><div><b>CAMPAIGN AGENT</b><span>EVIDENCE-GROUNDED PLANNER</span><strong>BUILDING</strong></div></div>
        </WidgetCard>

        <WidgetCard title="Hex Skill Radar" eyebrow="11 / FOCUS AREAS">
          <div className="hex-radar"><svg viewBox="0 0 220 190" role="img" aria-label="Six research and engineering focus areas"><polygon points="110,12 190,58 190,132 110,178 30,132 30,58" /><polygon className="hex-inner" points="110,42 164,73 164,117 110,148 56,117 56,73" /><polygon className="hex-core" points="110,60 145,80 145,110 110,130 75,110 75,80" /></svg><span>AI / SYSTEMS / DATA / SOFTWARE</span></div>
        </WidgetCard>

        <WidgetCard title="Scannable Vector QR Pass" eyebrow="12 / PORTFOLIO LINK">
          <div className="qr-pass"><img src="https://api.qrserver.com/v1/create-qr-code/?size=132x132&margin=8&data=https%3A%2F%2Fportfolio-sjha.vercel.app" alt="QR code linking to the SJAH portfolio" /><div><strong>SJAH</strong><span>SCAN TO VISIT</span><a href="https://portfolio-sjha.vercel.app" target="_blank" rel="noreferrer">OPEN PORTFOLIO ↗</a></div></div>
        </WidgetCard>

        <WidgetCard title="Coding Rhythm Histogram" eyebrow="14 / PUBLIC ACTIVITY">
          <div className="rhythm-chart">{days.map((day, i) => <div key={day}><span style={{ height: (10 + (rhythm[i] / maxRhythm) * 58) + "px" }} /><small>{day}</small></div>)}</div>
          <p className="widget-foot">Public GitHub events by weekday · not a measure of hours worked.</p>
        </WidgetCard>

        <WidgetCard title="3D Contribution City" eyebrow="20 / ANIMATED GITHUB ACTIVITY">
          <img className="city-widget-image" src="https://raw.githubusercontent.com/jouzia/jouzia/main/profile-3d-contrib/profile-green-animate.svg" alt="Animated midnight-blue and cyan 3D GitHub contribution city" loading="lazy" />
          <a className="widget-link" href="https://github.com/jouzia/jouzia/blob/main/profile-3d-contrib/profile-green-animate.svg" target="_blank" rel="noreferrer">OPEN CONTRIBUTION CITY <ArrowUpRight size={13} /></a>
        </WidgetCard>

        <WidgetCard title="Contribution Snake" eyebrow="19 / GITHUB ACTIVITY">
          <img className="snake-widget-image" src="https://raw.githubusercontent.com/jouzia/jouzia/output/github-snake-dark.svg" alt="Animated contribution snake based on public GitHub contributions" />
          <a className="widget-link" href="https://github.com/jouzia/jouzia#contributions" target="_blank" rel="noreferrer">VIEW CONTRIBUTION ANIMATION <ArrowUpRight size={13} /></a>
        </WidgetCard>

        <WidgetCard title="Live Activity Log" eyebrow="22 / PUBLIC GITHUB EVENTS" wide>
          <div className="activity-log">
            {recent.length ? recent.map(event => <div key={event.id}><span className="activity-dot" /><b>{readableEvent(event)}</b><span>{event.repo?.name?.replace("jouzia/", "") || "GitHub"}</span><small>{timeAgo(event.created_at)}</small></div>) : <p>{apiState === "limited" ? "Activity feed unavailable at the moment." : "Loading recent public activity…"}</p>}
          </div>
        </WidgetCard>

        {setupItems.map(([title, description, Icon], index) => <WidgetCard key={title} title={title} eyebrow={`${[2, 15, 16, 17, 18, 21, 20][index]} / CONNECTION REQUIRED`}>
          <div className="integration-placeholder"><Icon size={24} /><span>NOT CONNECTED</span><p>{description}</p></div>
        </WidgetCard>)}
      </div>
      <p className="profile-lab-note">Live data is fetched from public GitHub endpoints. Spotify, WakaTime, weather, RSS and authenticated contribution metrics are intentionally shown as unconnected until their data sources are configured.</p>
    </div>
  </section>;
}
