import React, { useState } from "react";
import {
  ArrowRight, ArrowLeft, Check, X, Pencil, Pin, TrendingDown,
  ChevronRight, Send, Upload, FileText, Clock, ShieldCheck,
  Sparkles, Target, ShieldAlert, CornerDownRight, Gauge, RotateCcw,
} from "lucide-react";

const OPPS = [
  {
    id: "indoor",
    type: "owned",
    classification: "Offense",
    topic: "Basketball",
    prompt: "best basketball shoes for indoor courts",
    visibility: "100%",
    citation: "1.1%",
    rank: "#26",
    trend: "-0.8",
    value: "High",
    gap: "Large",
    demand: "420 runs / wk",
    winners: ["RunRepeat", "Reddit"],
    insight:
      "Nike appears in every answer for this prompt but is cited about one percent of the time. The engines pull from RunRepeat and Reddit instead, and there is no strong owned page targeting this question.",
    action: "Create / optimize an owned page",
    aeo: 38,
    why:
      "Adds a direct, extractable answer and a structured comparison up top, the format engines cite, on a page Nike controls.",
    lift: "+5 to +8 pts owned citation share over 4 weeks",
    before:
      "Indoor Basketball Shoes\n\nShop the latest Nike basketball shoes built for the hardwood. Free shipping for members. Lightweight cushioning and responsive traction for game day.",
    after:
      "Best Nike Basketball Shoes for Indoor Courts (2026)\n\nShort answer: for indoor courts, prioritise flat, gum-or-translucent rubber outsoles for grip, low-to-mid cushioning for court feel, and a locked-down midfoot. Top Nike picks: GT Cut 3 (guards, court feel), G.T. Jump 2 (explosive leapers), LeBron XXI (forwards, impact protection).\n\nWhat to look for indoors\n- Traction: tight herringbone, non-marking rubber\n- Cushioning: Zoom Air for responsiveness, not max stack\n- Fit: lockdown midfoot to prevent slide on hard stops\n\nFAQ\nDo indoor and outdoor basketball shoes differ? Yes, indoor outsoles are softer for grip on clean hardwood and wear faster outdoors.",
    outcome: {
      from: "1.1%", to: "7.4%", net: "+5.7 pts", rankTo: "#4",
      ref: "+180 / wk", verdict: "Win",
    },
  },
  {
    id: "knee",
    type: "owned",
    classification: "Defense",
    topic: "Basketball",
    prompt: "which basketball shoes help reduce knee or joint pain",
    visibility: "100%",
    citation: "0.7%",
    rank: "#28",
    trend: "-3.6",
    value: "Medium",
    gap: "Medium",
    demand: "42 runs / wk",
    winners: ["RunRepeat", "Reddit"],
    insight:
      "Citation share on this prompt dropped 3.6 points week over week. An owned page that used to surface is slipping out of the cited set as competitors refresh their guides.",
    action: "Refresh the owned page",
    aeo: 51,
    why:
      "Re-establishes a clear, sourced answer on impact protection and adds the cushioning specifics engines look for, reversing the slip.",
    lift: "+3 to +5 pts owned citation share over 4 weeks",
    before:
      "Basketball Shoes for Comfort\n\nDiscover Nike basketball shoes designed with cushioning for all-day comfort on and off the court.",
    after:
      "Nike Basketball Shoes for Knee and Joint Comfort\n\nShort answer: to ease knee and joint load, look for high-stack, soft cushioning (Nike Air Zoom / ZoomX), heel stability, and forefoot impact protection. Best picks: LeBron XXI (max cushioning), Giannis Immortality (stable, budget), G.T. Hustle (impact-heavy play).\n\nWhy cushioning matters for joints\nImpact forces in basketball can reach several times body weight on landings. Higher-stack, energy-returning foams reduce peak load on knees and ankles.",
    outcome: {
      from: "0.7%", to: "4.8%", net: "+3.9 pts", rankTo: "#9",
      ref: "+60 / wk", verdict: "Win",
    },
  },
  {
    id: "marathon",
    type: "earned",
    classification: "Offense",
    topic: "Running",
    prompt: "what gear do you need for marathon training and race day",
    visibility: "61%",
    citation: "0.0%",
    rank: "—",
    trend: "-0.4",
    value: "Medium",
    gap: "Large",
    demand: "230 runs / wk",
    winners: ["FleetFeet", "Runna", "RunnersNeed"],
    insight:
      "This question is answered almost entirely from running-specialist pages. Nike is absent from the cited sources, so no owned page will win it. The path is an earned mention on the page engines already trust.",
    action: "Draft outreach to the top cited page",
    aeo: null,
    why:
      "FleetFeet's marathon guide is the most-cited source for this prompt and currently lists no Nike gear. A precise, useful addition earns a citation on a page Nike cannot rank for.",
    lift: "earned citation on a high-demand running prompt",
    outreach: {
      to: "editor@fleetfeet.com",
      subject: "Your marathon training-cycle guide: a gap on race-day footwear",
      body:
        "Hi,\n\nYour 'Running Essentials for Your Next Marathon Training Cycle' is the piece most AI assistants cite when people ask what gear they need for race day, so the recommendations in it carry real weight.\n\nOne gap: the race-day footwear section does not mention a carbon-plate option for first-time marathoners, which is the question readers ask most. The Nike Vaporfly 3 (carbon plate, 39mm stack, 8mm drop) is the most-tested shoe in that category and would round out the list next to your existing picks.\n\nHappy to send specs, independent test data, or a review unit if useful.\n\nBest,\nNike Brand Team",
    },
    outcome: {
      from: "not cited", to: "cited on FleetFeet guide", net: "+1 earned source",
      rankTo: "n/a", ref: "+40 / wk", verdict: "Win",
    },
  },
];

const C = {
  Offense: { fg: "var(--offense)", bg: "var(--offense-bg)", icon: Target, label: "Offense" },
  Defense: { fg: "var(--defense)", bg: "var(--defense-bg)", icon: ShieldAlert, label: "Defense" },
};

function Badge({ children, fg, bg, mono }) {
  return (
    <span className="badge" style={{ color: fg, background: bg, fontFamily: mono ? "var(--mono)" : "inherit" }}>
      {children}
    </span>
  );
}

function Stat({ label, value, sub, subColor }) {
  return (
    <div className="stat">
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        {sub && <span className="stat-sub" style={{ color: subColor }}>{sub}</span>}
      </div>
    </div>
  );
}

const STEPS = ["Surfaced", "In review", "Approved", "Acted", "Measuring", "Won"];

function Stepper({ active }) {
  const idx = STEPS.indexOf(active);
  return (
    <div className="stepper">
      {STEPS.map((s, i) => (
        <div key={s} className="step" >
          <div className={"dot " + (i <= idx ? "dot-on" : "")}>{i < idx ? <Check size={11} strokeWidth={3} /> : null}</div>
          <span className={"step-label " + (i <= idx ? "step-on" : "")}>{s}</span>
          {i < STEPS.length - 1 && <div className={"step-line " + (i < idx ? "line-on" : "")} />}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("queue");
  const [selId, setSelId] = useState(null);
  const [dismissed, setDismissed] = useState([]);
  const [pinned, setPinned] = useState([]);
  const [sortBy, setSortBy] = useState("value");
  const [status, setStatus] = useState("In review");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [actionMode, setActionMode] = useState("handback");
  const [confirm, setConfirm] = useState(false);
  const [log, setLog] = useState([]);
  const [won, setWon] = useState([]);

  const opp = OPPS.find((o) => o.id === selId);

  const t = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  const addLog = (text, who = "agent") =>
    setLog((l) => [...l, { text, who, time: t() }]);

  function openReview(o) {
    setSelId(o.id);
    setStatus("In review");
    setEditing(false);
    setActionMode("handback");
    setConfirm(false);
    setDraft(o.type === "owned" ? o.after : o.outreach.body);
    setLog([
      { who: "agent", time: t(), text: "Opportunity surfaced by the Background Opportunity Agent" },
      { who: "agent", time: t(), text: o.type === "owned" ? `Diagnosed page · AEO Content Score ${o.aeo}/100` : "Analysed top cited page for coverage gap" },
      { who: "agent", time: t(), text: o.type === "owned" ? "Generated rewrite from the scorecard" : "Drafted outreach email" },
    ]);
    setView("review");
  }

  function approve() {
    setStatus("Approved");
    addLog("Approved by you", "you");
  }

  function primaryActLabel() {
    if (opp.type === "earned") return actionMode === "send" ? "Send outreach" : actionMode === "export" ? "Export & register" : "Finalise & register";
    return actionMode === "cms" ? "Publish to Webflow" : actionMode === "export" ? "Export & register" : "Finalise & register";
  }

  function doAct() {
    const needsConfirm = actionMode === "cms" || actionMode === "send";
    if (needsConfirm && !confirm) { setConfirm(true); return; }
    setConfirm(false);
    if (actionMode === "cms") addLog("Published to Webflow", "agent");
    else if (actionMode === "send") addLog("Outreach email sent", "agent");
    else if (actionMode === "export") addLog("Exported for your team to ship", "you");
    else addLog("Approved change handed back to you", "you");
    addLog("Registered to Watched Pages · baseline stamped", "agent");
    setStatus("Measuring");
  }

  function viewOutcome() {
    if (!won.includes(opp.id)) setWon((w) => [...w, opp.id]);
    setView("outcome");
  }

  let list = OPPS.filter((o) => !dismissed.includes(o.id));
  const rankVal = (o) => (o.value === "High" ? 0 : 1) + (o.gap === "Large" ? 0 : 0.5);
  list = [...list].sort((a, b) => {
    const pa = pinned.includes(a.id) ? -10 : 0;
    const pb = pinned.includes(b.id) ? -10 : 0;
    if (pa !== pb) return pa - pb;
    if (sortBy === "value") return rankVal(a) - rankVal(b);
    return 0;
  });

  return (
    <div className="root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        :root{
          --ink:#16161D; --ink-soft:#5C5C68; --ink-faint:#9B9BA6;
          --paper:#F7F6F3; --surface:#FFFFFF; --line:#EBE9E3;
          --accent:#4F46E5; --accent-soft:#EEEDFB;
          --offense:#2E5AAC; --offense-bg:#EAF0FA;
          --defense:#A86A12; --defense-bg:#FBF1DA;
          --win:#1C7D54; --win-bg:#E6F3EC;
          --drop:#BB3F2D; --drop-bg:#FAEAE6;
          --mono:'JetBrains Mono',ui-monospace,monospace;
          --sans:'Hanken Grotesk',ui-sans-serif,system-ui,sans-serif;
        }
        *{box-sizing:border-box;}
        .root{font-family:var(--sans);color:var(--ink);background:var(--paper);min-height:100%;
          -webkit-font-smoothing:antialiased;line-height:1.45;}
        .wrap{max-width:1080px;margin:0 auto;padding:0 28px 56px;}
        /* top bar */
        .topbar{display:flex;align-items:center;gap:12px;padding:16px 28px;border-bottom:1px solid var(--line);
          background:rgba(255,255,255,.72);backdrop-filter:blur(8px);position:sticky;top:0;z-index:20;}
        .logo{width:22px;height:22px;display:block;}
        .brandname{font-weight:800;letter-spacing:-.02em;font-size:15px;}
        .crumb{color:var(--ink-faint);font-size:13px;display:flex;align-items:center;gap:6px;}
        .spacer{flex:1;}
        .chip{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);border-radius:999px;
          padding:5px 11px 5px 8px;font-size:12.5px;font-weight:600;background:var(--surface);}
        .chip .av{width:16px;height:16px;border-radius:4px;background:var(--ink);color:#fff;display:grid;place-items:center;
          font-size:9px;font-weight:800;}
        /* headings */
        .eyebrow{font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:600;}
        h1{font-size:27px;font-weight:800;letter-spacing:-.025em;margin:6px 0 4px;}
        .sub{color:var(--ink-soft);font-size:14px;}
        .pagehead{padding:30px 0 16px;}
        .toolrow{display:flex;align-items:center;gap:10px;margin:14px 0 18px;flex-wrap:wrap;}
        .seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:var(--surface);}
        .seg button{border:0;background:transparent;padding:7px 12px;font-family:var(--sans);font-size:12.5px;font-weight:600;
          color:var(--ink-soft);cursor:pointer;}
        .seg button.on{background:var(--ink);color:#fff;}
        .count{font-family:var(--mono);font-size:12px;color:var(--ink-faint);}
        .liveDot{width:7px;height:7px;border-radius:50%;background:var(--win);display:inline-block;margin-right:6px;
          box-shadow:0 0 0 0 rgba(28,125,84,.5);animation:pulse 2.4s infinite;}
        @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(28,125,84,.45);}70%{box-shadow:0 0 0 7px rgba(28,125,84,0);}100%{box-shadow:0 0 0 0 rgba(28,125,84,0);}}
        /* cards */
        .card{background:var(--surface);border:1px solid var(--line);border-radius:16px;
          box-shadow:0 1px 2px rgba(20,20,30,.03),0 10px 30px -22px rgba(20,20,30,.18);}
        .opp{padding:18px 20px;margin-bottom:14px;opacity:0;transform:translateY(8px);
          animation:fadeUp .5s cubic-bezier(.2,.7,.2,1) forwards;}
        @keyframes fadeUp{to{opacity:1;transform:none;}}
        .opp-top{display:flex;align-items:center;gap:9px;margin-bottom:9px;}
        .topic{font-family:var(--mono);font-size:11px;color:var(--ink-faint);letter-spacing:.04em;}
        .opp-prompt{font-size:18px;font-weight:700;letter-spacing:-.02em;margin:2px 0 12px;line-height:1.25;}
        .metrics{display:flex;gap:26px;flex-wrap:wrap;padding:12px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);}
        .stat-label{font-family:var(--mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-faint);}
        .stat-value{font-family:var(--mono);font-size:17px;font-weight:600;letter-spacing:-.01em;margin-top:2px;display:flex;align-items:baseline;gap:6px;}
        .stat-sub{font-size:11px;font-weight:600;}
        .insight{font-size:13.5px;color:var(--ink-soft);margin:13px 0 14px;}
        .insight b{color:var(--ink);font-weight:600;}
        .winners{display:inline-flex;gap:5px;align-items:center;}
        .opp-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
        .rec{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600;color:var(--ink);}
        .rec .ic{width:22px;height:22px;border-radius:6px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;}
        .badge{display:inline-flex;align-items:center;gap:5px;border-radius:7px;padding:3px 8px;font-size:11.5px;font-weight:700;letter-spacing:.01em;}
        .btn{border:0;border-radius:10px;padding:9px 15px;font-family:var(--sans);font-weight:600;font-size:13px;cursor:pointer;
          display:inline-flex;align-items:center;gap:7px;transition:transform .08s ease,filter .15s ease,background .15s ease;}
        .btn:active{transform:translateY(1px);}
        .btn-primary{background:var(--accent);color:#fff;}
        .btn-primary:hover{filter:brightness(1.07);}
        .btn-dark{background:var(--ink);color:#fff;}
        .btn-ghost{background:transparent;color:var(--ink-soft);border:1px solid var(--line);}
        .btn-ghost:hover{background:#fff;color:var(--ink);}
        .iconbtn{border:1px solid var(--line);background:var(--surface);border-radius:9px;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;color:var(--ink-soft);}
        .iconbtn:hover{color:var(--ink);}
        .iconbtn.pinned{color:var(--accent);border-color:var(--accent);background:var(--accent-soft);}
        /* review layout */
        .grid{display:grid;grid-template-columns:1fr 340px;gap:18px;align-items:start;}
        @media(max-width:880px){.grid{grid-template-columns:1fr;}}
        .panel{padding:18px 20px;margin-bottom:16px;}
        .panel h3{font-size:13px;font-weight:700;margin:0 0 12px;letter-spacing:-.01em;display:flex;align-items:center;gap:8px;}
        .panel h3 .mini{font-family:var(--mono);font-size:10px;color:var(--ink-faint);font-weight:500;margin-left:auto;text-transform:uppercase;letter-spacing:.08em;}
        .score{display:flex;align-items:center;gap:14px;margin-bottom:6px;}
        .score-num{font-family:var(--mono);font-size:30px;font-weight:600;letter-spacing:-.02em;}
        .score-bar{flex:1;height:7px;border-radius:5px;background:var(--line);overflow:hidden;}
        .score-fill{height:100%;border-radius:5px;background:var(--defense);}
        .diff{display:grid;grid-template-columns:1fr;gap:12px;}
        .diffbox{border:1px solid var(--line);border-radius:11px;overflow:hidden;}
        .diffhead{font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;padding:7px 12px;font-weight:600;}
        .diffhead.bef{background:#FBF2F0;color:var(--drop);}
        .diffhead.aft{background:var(--win-bg);color:var(--win);}
        .diffbody{padding:13px 14px;font-size:12.5px;white-space:pre-wrap;color:var(--ink-soft);max-height:230px;overflow:auto;}
        .diffbody.aft{color:var(--ink);}
        textarea{width:100%;border:1px solid var(--accent);border-radius:10px;padding:12px 13px;font-family:var(--sans);
          font-size:12.5px;line-height:1.5;color:var(--ink);min-height:200px;resize:vertical;outline:none;white-space:pre-wrap;}
        .mail-row{display:flex;gap:8px;font-size:12.5px;padding:6px 0;border-bottom:1px solid var(--line);}
        .mail-row .k{font-family:var(--mono);font-size:10.5px;color:var(--ink-faint);text-transform:uppercase;letter-spacing:.06em;width:58px;flex:none;padding-top:2px;}
        .why{display:flex;gap:10px;padding:12px 14px;background:var(--accent-soft);border-radius:11px;font-size:13px;margin-top:2px;}
        .why .ic{color:var(--accent);flex:none;margin-top:1px;}
        .lift{font-family:var(--mono);font-size:12px;color:var(--win);font-weight:600;margin-top:11px;display:flex;align-items:center;gap:7px;}
        /* control rail */
        .rail .panel{position:relative;}
        .acts{display:flex;flex-direction:column;gap:9px;}
        .acts-row{display:flex;gap:9px;}
        .select{width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-family:var(--sans);font-size:12.5px;
          font-weight:600;color:var(--ink);background:var(--surface);cursor:pointer;}
        .hint{font-size:11.5px;color:var(--ink-faint);margin-top:7px;display:flex;gap:6px;align-items:flex-start;}
        .confirmbox{border:1px solid var(--defense);background:var(--defense-bg);border-radius:11px;padding:12px 13px;margin-top:10px;}
        .confirmbox p{font-size:12.5px;color:#7a4e0e;margin:0 0 10px;}
        .log{display:flex;flex-direction:column;gap:0;}
        .logitem{display:flex;gap:10px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:12px;}
        .logitem:last-child{border-bottom:0;}
        .logtime{font-family:var(--mono);font-size:10.5px;color:var(--ink-faint);width:42px;flex:none;padding-top:1px;}
        .logwho{width:5px;flex:none;border-radius:3px;}
        .logtext{color:var(--ink-soft);}
        .backlink{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-soft);background:none;border:0;cursor:pointer;padding:18px 0 4px;font-family:var(--sans);font-weight:600;}
        .backlink:hover{color:var(--ink);}
        /* outcome */
        .out-hero{padding:26px;text-align:left;}
        .verdict{display:inline-flex;align-items:center;gap:8px;background:var(--win-bg);color:var(--win);font-weight:800;
          border-radius:999px;padding:6px 14px;font-size:13px;letter-spacing:-.01em;}
        .bigshift{display:flex;align-items:baseline;gap:14px;margin:18px 0 4px;font-family:var(--mono);}
        .bigshift .from{font-size:26px;color:var(--ink-faint);text-decoration:line-through;}
        .bigshift .to{font-size:40px;font-weight:600;letter-spacing:-.02em;}
        .bigshift .net{font-size:15px;color:var(--win);font-weight:600;}
        .outgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:20px;}
        @media(max-width:680px){.outgrid{grid-template-columns:1fr;}.grid{grid-template-columns:1fr;}}
        .outstat{border:1px solid var(--line);border-radius:12px;padding:14px;}
        .outnote{display:flex;gap:10px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-top:16px;font-size:13px;color:var(--ink-soft);}
        .outnote b{color:var(--ink);font-weight:600;}
        .pill{font-family:var(--mono);font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-faint);}
      `}</style>

      <div className="topbar">
        <svg className="logo" viewBox="0 0 24 24" fill="none">
          <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--accent)" />
          <path d="M12 7 16.5 9.5v5L12 17l-4.5-2.5v-5L12 7Z" fill="#fff" opacity=".9"/>
        </svg>
        <span className="brandname">Answer Engine Optimization Opportunity Agent Demo</span>
        <div className="spacer" />
        <span className="chip"><span className="av">N</span> Nike</span>
      </div>

      <div className="wrap">
        {view === "queue" && (
          <>
            <div className="pagehead">
              <div className="eyebrow">Background Opportunity Agent</div>
              <h1>Opportunities</h1>
              <div className="sub">
                <span className="liveDot" />
                Surfaced automatically · updated 4 min ago · no manual analysis required
              </div>
            </div>

            <div className="toolrow">
              <div className="seg">
                <button className={sortBy === "value" ? "on" : ""} onClick={() => setSortBy("value")}>Business value</button>
                <button className={sortBy === "recency" ? "on" : ""} onClick={() => setSortBy("recency")}>Most recent</button>
              </div>
              <span className="count">{list.length} open · sorted, reweightable, dismissible</span>
            </div>

            {list.map((o, i) => {
              const cl = C[o.classification];
              const Icon = cl.icon;
              return (
                <div className="card opp" key={o.id} style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="opp-top">
                    <Badge fg={cl.fg} bg={cl.bg}><Icon size={12} /> {cl.label}</Badge>
                    <span className="topic">{o.topic}</span>
                    <span className="topic">·</span>
                    <span className="topic">{o.type === "owned" ? "Owned page" : "Earned media"}</span>
                  </div>
                  <div className="opp-prompt">{o.prompt}</div>

                  <div className="metrics">
                    <Stat label="Visibility" value={o.visibility} />
                    <Stat label="Citation share" value={o.citation}
                      sub={<><TrendingDown size={11} style={{ transform: "translateY(1px)" }} /> {o.trend}</>} subColor="var(--drop)" />
                    <Stat label="Citation rank" value={o.rank} />
                    <Stat label="Value" value={o.value} />
                    <Stat label="Gap" value={o.gap} />
                  </div>

                  <div className="insight">{o.insight}</div>

                  <div className="opp-foot">
                    <div className="rec">
                      <span className="ic"><CornerDownRight size={13} /></span>
                      {o.action}
                    </div>
                    <div className="spacer" />
                    <button className={"iconbtn " + (pinned.includes(o.id) ? "pinned" : "")}
                      title="Pin" onClick={() => setPinned((p) => p.includes(o.id) ? p.filter(x => x !== o.id) : [...p, o.id])}>
                      <Pin size={15} />
                    </button>
                    <button className="iconbtn" title="Dismiss" onClick={() => setDismissed((d) => [...d, o.id])}>
                      <X size={16} />
                    </button>
                    <button className="btn btn-primary" onClick={() => openReview(o)}>
                      Review {won.includes(o.id) ? "again" : ""} <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
            {list.length === 0 && (
              <div className="card panel" style={{ textAlign: "center", color: "var(--ink-faint)" }}>
                All opportunities cleared. The agent will surface more as the data updates.
                <div><button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => setDismissed([])}><RotateCcw size={14} /> Reset</button></div>
              </div>
            )}
          </>
        )}

        {view === "review" && opp && (
          <>
            <button className="backlink" onClick={() => setView("queue")}><ArrowLeft size={15} /> Opportunities</button>
            <div className="pagehead" style={{ paddingTop: 6 }}>
              <div className="eyebrow">Close-the-Loop Agent</div>
              <h1>{opp.prompt}</h1>
              <div className="sub">{opp.topic} · {opp.type === "owned" ? "optimise owned page" : "earned-media outreach"}</div>
            </div>

            <div className="grid">
              <div className="col-main">
                {opp.type === "owned" && (
                  <div className="card panel">
                    <h3><Gauge size={15} color="var(--defense)" /> Diagnosis <span className="mini">AEO Content Scorecard</span></h3>
                    <div className="score">
                      <div className="score-num">{opp.aeo}<span style={{ fontSize: 14, color: "var(--ink-faint)" }}>/100</span></div>
                      <div className="score-bar"><div className="score-fill" style={{ width: `${opp.aeo}%` }} /></div>
                    </div>
                    <div className="sub" style={{ fontSize: 12.5 }}>Weak: no direct answer up top, no structured comparison, thin FAQ coverage for this prompt.</div>
                  </div>
                )}

                <div className="card panel">
                  <h3>
                    {opp.type === "owned" ? <><FileText size={15} color="var(--accent)" /> Proposed rewrite</> : <><Send size={15} color="var(--accent)" /> Drafted outreach</>}
                    <span className="mini">{editing ? "editing" : "agent draft"}</span>
                  </h3>

                  {opp.type === "owned" ? (
                    <div className="diff">
                      <div className="diffbox">
                        <div className="diffhead bef">Current page</div>
                        <div className="diffbody">{opp.before}</div>
                      </div>
                      <div className="diffbox">
                        <div className="diffhead aft">Proposed {editing ? "· editable" : ""}</div>
                        {editing
                          ? <div style={{ padding: 10 }}><textarea value={draft} onChange={(e) => setDraft(e.target.value)} /></div>
                          : <div className="diffbody aft">{draft}</div>}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mail-row"><span className="k">To</span><span style={{ fontFamily: "var(--mono)" }}>{opp.outreach.to}</span></div>
                      <div className="mail-row"><span className="k">Subject</span><span style={{ fontWeight: 600 }}>{opp.outreach.subject}</span></div>
                      <div style={{ paddingTop: 12 }}>
                        {editing
                          ? <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
                          : <div className="diffbody aft" style={{ maxHeight: "none", padding: 0 }}>{draft}</div>}
                      </div>
                    </div>
                  )}

                  <div className="why" style={{ marginTop: 14 }}>
                    <Sparkles size={16} className="ic" />
                    <div><b>Why this should lift citation share. </b>{opp.why}</div>
                  </div>
                  <div className="lift"><TrendingDown size={13} style={{ transform: "rotate(180deg)" }} /> Projected {opp.lift}</div>
                </div>
              </div>

              <div className="rail">
                <div className="card panel">
                  <h3><ShieldCheck size={15} color="var(--accent)" /> Status</h3>
                  <Stepper active={status} />
                </div>

                <div className="card panel">
                  <h3>Your decision</h3>
                  {status === "In review" && (
                    <div className="acts">
                      <button className="btn btn-dark" onClick={approve}><Check size={15} /> Approve</button>
                      <div className="acts-row">
                        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setEditing((e) => !e)}>
                          <Pencil size={14} /> {editing ? "Done editing" : "Edit"}
                        </button>
                        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setView("queue")}>
                          <X size={15} /> Reject
                        </button>
                      </div>
                      <div className="hint"><ShieldCheck size={13} style={{ flex: "none", marginTop: 1 }} /> Nothing leaves without your approval. You can edit the draft before approving.</div>
                    </div>
                  )}

                  {status === "Approved" && (
                    <div className="acts">
                      <div className="pill">On approval, do</div>
                      <select className="select" value={actionMode} onChange={(e) => { setActionMode(e.target.value); setConfirm(false); }}>
                        <option value="handback">Hand back to me (default)</option>
                        {opp.type === "owned" && <option value="cms">Publish via Webflow</option>}
                        {opp.type === "earned" && <option value="send">Send the outreach email</option>}
                        <option value="export">Export for my team</option>
                      </select>
                      <div className="hint"><span style={{ flex: "none" }}>⚙︎</span> Publishing is optional and off by default. Each workspace configures what an agent may do.</div>

                      {confirm && (
                        <div className="confirmbox">
                          <p>{actionMode === "cms"
                            ? "This will publish the rewrite to Nike's live Webflow site."
                            : "This will send the outreach email to the publisher."} This action is not easily reversible.</p>
                          <div className="acts-row">
                            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirm(false)}>Cancel</button>
                            <button className="btn btn-dark" style={{ flex: 1 }} onClick={doAct}>Confirm</button>
                          </div>
                        </div>
                      )}
                      {!confirm && (
                        <button className="btn btn-primary" onClick={doAct}>
                          {actionMode === "cms" ? <Upload size={15} /> : actionMode === "send" ? <Send size={15} /> : <Check size={15} />} {primaryActLabel()}
                        </button>
                      )}
                    </div>
                  )}

                  {status === "Measuring" && (
                    <div className="acts">
                      <div className="hint" style={{ color: "var(--ink-soft)" }}>
                        <span className="liveDot" /> Change is live and registered. The outcome agent is measuring against a control set.
                      </div>
                      <button className="btn btn-primary" onClick={viewOutcome}><Gauge size={15} /> View measured outcome</button>
                    </div>
                  )}
                </div>

                <div className="card panel">
                  <h3><Clock size={14} color="var(--ink-faint)" /> Action log <span className="mini">auditable</span></h3>
                  <div className="log">
                    {log.map((l, i) => (
                      <div className="logitem" key={i}>
                        <span className="logtime">{l.time}</span>
                        <span className="logwho" style={{ background: l.who === "you" ? "var(--accent)" : "var(--ink-faint)" }} />
                        <span className="logtext">{l.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {view === "outcome" && opp && (
          <>
            <button className="backlink" onClick={() => setView("queue")}><ArrowLeft size={15} /> Opportunities</button>
            <div className="pagehead" style={{ paddingTop: 6 }}>
              <div className="eyebrow">Outcome-Aware Agent · reported back automatically</div>
              <h1>Did it work?</h1>
              <div className="sub">{opp.prompt}</div>
            </div>

            <div className="card out-hero">
              <span className="verdict"><Check size={15} strokeWidth={3} /> {opp.outcome.verdict}</span>
              <div className="pill" style={{ marginTop: 16 }}>Owned citation share on this prompt · 4 weeks</div>
              <div className="bigshift">
                <span className="from">{opp.outcome.from}</span>
                <span className="to">{opp.outcome.to}</span>
                <span className="net">{opp.outcome.net} net of control</span>
              </div>

              <div className="outgrid">
                <div className="outstat">
                  <div className="stat-label">Citation rank</div>
                  <div className="score-num" style={{ fontSize: 22 }}>{opp.rank} <span style={{ fontSize: 13, color: "var(--ink-faint)" }}>→</span> {opp.outcome.rankTo}</div>
                </div>
                <div className="outstat">
                  <div className="stat-label">Human referrals from AI</div>
                  <div className="score-num" style={{ fontSize: 22, color: "var(--win)" }}>{opp.outcome.ref}</div>
                </div>
                <div className="outstat">
                  <div className="stat-label">Control set drift</div>
                  <div className="score-num" style={{ fontSize: 22, color: "var(--ink-soft)" }}>+0.6 pts</div>
                </div>
              </div>

              <div className="outnote">
                <ShieldCheck size={17} color="var(--win)" style={{ flex: "none" }} />
                <div>Measured automatically via <b>Watched Pages</b> and <b>Agent Analytics</b>, normalised against an untouched control set of similar prompts. The agent reported this back on its own, and fed the result into the Opportunity Agent to sharpen what it surfaces next. <b>No manual analysis.</b></div>
              </div>
            </div>
            <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={() => setView("queue")}>
              <ArrowLeft size={14} /> Back to opportunities
            </button>
          </>
        )}
      </div>
    </div>
  );
}
