import { useState, useEffect } from "react";

const FAMILY = [
  { id: 1, name: "Mum", initial: "M", color: "#c45e3e", bg: "#fdeee9" },
  { id: 2, name: "Dad", initial: "D", color: "#2d6fa3", bg: "#e5f0f9" },
  { id: 3, name: "Lily", initial: "L", color: "#4a7c59", bg: "#e8f0ea" },
  { id: 4, name: "Sam", initial: "S", color: "#6b4c8a", bg: "#f0eaf6" },
];

const TODAY = new Date();
const fmt = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const timeStr = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

const EVENTS = [
  { id: 1, title: "Dentist – Lily", time: "09:30", day: "Today", color: "#c45e3e", bg: "#fdeee9", icon: "🦷", member: 3 },
  { id: 2, title: "School Play", time: "18:00", day: "Today", color: "#4a7c59", bg: "#e8f0ea", icon: "🎭", member: 3 },
  { id: 3, title: "Team standup", time: "10:00", day: "Tomorrow", color: "#2d6fa3", bg: "#e5f0f9", icon: "💼", member: 2 },
  { id: 4, title: "Yoga class", time: "07:30", day: "Wed", color: "#c45e3e", bg: "#fdeee9", icon: "🧘", member: 1 },
  { id: 5, title: "Football practice", time: "16:00", day: "Wed", color: "#6b4c8a", bg: "#f0eaf6", icon: "⚽", member: 4 },
];

const SHOPPING = [
  { id: 1, name: "Milk (2L)", done: false, who: 1 },
  { id: 2, name: "Bread", done: true, who: 2 },
  { id: 3, name: "Birthday candles", done: false, who: null },
  { id: 4, name: "Sam's shin pads", done: false, who: 4 },
  { id: 5, name: "Pasta & sauce", done: true, who: 1 },
  { id: 6, name: "Orange juice", done: false, who: null },
];

const BIRTHDAYS = [
  { name: "Grandma Rose", date: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 4), age: 72 },
  { name: "Sam", date: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 18), age: 11 },
  { name: "Uncle Pete", date: new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, 14), age: 45 },
];

const TASKS = [
  { id: 1, text: "Hoover living room", done: false, member: 3, points: 10 },
  { id: 2, text: "Empty dishwasher", done: true, member: 4, points: 5 },
  { id: 3, text: "Take bins out", done: false, member: 2, points: 8 },
  { id: 4, text: "Feed Biscuit 🐕", done: true, member: 3, points: 5 },
  { id: 5, text: "Tidy bedroom", done: false, member: 4, points: 10 },
];

const HEALTH = [
  { name: "Mum", item: "GP annual check-up", due: "in 12 days", color: "#c45e3e", bg: "#fdeee9" },
  { name: "Sam", item: "Optician appointment", due: "in 3 days", color: "#6b4c8a", bg: "#f0eaf6", urgent: true },
  { name: "Lily", item: "Flu vaccine", due: "overdue", color: "#4a7c59", bg: "#e8f0ea", urgent: true },
];

const TRAVEL = {
  name: "Summer Holiday 🌊",
  dest: "Lanzarote, Spain",
  dates: "14–21 Aug",
  daysLeft: 48,
  packed: 6,
  total: 24,
};

function Avatar({ member, size = 28 }) {
  const m = FAMILY.find((f) => f.id === member);
  if (!m) return null;
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: m.bg, border: `1.5px solid ${m.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, fontWeight: 600, color: m.color, flexShrink: 0 }}>
      {m.initial}
    </div>
  );
}

function Widget({ title, icon, children, accent = "#4a7c59", delay = 0, action, actionLabel }) {
  return (
    <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #ede9e3", padding: "18px 20px", animationDelay: `${delay}ms`, animation: "fadeUp 0.5s ease both" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: accent + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{icon}</div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#2a2520", fontFamily: "'Lora', Georgia, serif", letterSpacing: "-0.01em" }}>{title}</span>
        </div>
        {action && (
          <button onClick={action} style={{ fontSize: 11, color: accent, background: accent + "14", border: "none", borderRadius: 20, padding: "4px 10px", cursor: "pointer", fontWeight: 500 }}>
            {actionLabel || "View all"}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export default function FamilyDashboard() {
  const [time, setTime] = useState(timeStr());
  const [shopping, setShopping] = useState(SHOPPING);
  const [tasks, setTasks] = useState(TASKS);
  const [activeFilter, setActiveFilter] = useState(null);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening");
    const t = setInterval(() => setTime(timeStr()), 30000);
    return () => clearInterval(t);
  }, []);

  const toggleShop = (id) => setShopping((s) => s.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const toggleTask = (id) => setTasks((t) => t.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  const filteredEvents = activeFilter ? EVENTS.filter((e) => e.member === activeFilter) : EVENTS;
  const doneShop = shopping.filter((s) => s.done).length;
  const doneTasks = tasks.filter((t) => t.done).length;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f4ef", fontFamily: "'DM Sans', system-ui, sans-serif", color: "#2a2520" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@500;600&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
        * { box-sizing: border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #d4cfc8; border-radius: 4px; }
        .chk:checked + span { text-decoration: line-through; opacity: 0.45; }
        .member-pill { cursor:pointer; transition: all .15s; user-select:none; }
        .member-pill:hover { opacity:.85; }
        .member-pill.active { transform: scale(1.05); }
        .row-hover { transition: background .12s; border-radius: 8px; }
        .row-hover:hover { background: #f7f4ef; }
        .prog-bar { height: 5px; border-radius: 3px; background: #ede9e3; overflow:hidden; }
        .prog-fill { height: 100%; border-radius: 3px; transition: width .6s ease; }
        .urgent-badge { animation: pulse 2s ease-in-out infinite; }
      `}</style>

      {/* Top bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #ede9e3", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: "#4a7c59", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🏡</div>
          <span style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600, fontSize: 17, color: "#2a2520", letterSpacing: "-0.02em" }}>FamilyHub</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {FAMILY.map((m) => (
            <button key={m.id} className={`member-pill ${activeFilter === m.id ? "active" : ""}`}
              onClick={() => setActiveFilter(activeFilter === m.id ? null : m.id)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px 5px 6px", border: activeFilter === m.id ? `1.5px solid ${m.color}` : "1.5px solid #ede9e3", borderRadius: 20, background: activeFilter === m.id ? m.bg : "#fff", cursor: "pointer" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: m.bg, border: `1.5px solid ${m.color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: m.color }}>{m.initial}</div>
              <span style={{ fontSize: 12, fontWeight: 500, color: activeFilter === m.id ? m.color : "#7a6f66" }}>{m.name}</span>
            </button>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "#9a9088", fontWeight: 500 }}>{time}</div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 20px" }}>

        {/* Hero greeting */}
        <div style={{ marginBottom: 24, animation: "fadeUp .4s ease both" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h1 style={{ fontFamily: "'Lora', Georgia, serif", fontSize: 28, fontWeight: 600, color: "#2a2520", letterSpacing: "-0.03em", lineHeight: 1.1 }}>{greeting}, Henderson family 👋</h1>
              <p style={{ marginTop: 5, fontSize: 13, color: "#9a9088" }}>{fmt(TODAY)} · {filteredEvents.filter(e => e.day === "Today").length} events today · {doneShop}/{shopping.length} shopping items ·  {doneTasks}/{tasks.length} tasks done</p>
            </div>
            <div style={{ background: "#4a7c5912", border: "1px solid #4a7c5930", borderRadius: 12, padding: "8px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#4a7c59", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em" }}>Next Trip</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2520", marginTop: 2 }}>{TRAVEL.dest}</div>
              <div style={{ fontSize: 12, color: "#4a7c59", fontWeight: 500 }}>{TRAVEL.daysLeft} days away ✈️</div>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>

          {/* Calendar / Events */}
          <Widget title="Upcoming Events" icon="🗓️" accent="#2d6fa3" delay={60} action={() => {}} actionLabel="Open calendar">
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {["Today", "Tomorrow", "Wed"].map((d) => (
                <span key={d} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: d === "Today" ? "#2d6fa3" : "#ede9e3", color: d === "Today" ? "#fff" : "#7a6f66", fontWeight: 500 }}>{d}</span>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {filteredEvents.map((e) => (
                <div key={e.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 8px" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: e.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{e.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#2a2520", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.title}</div>
                    <div style={{ fontSize: 11, color: "#9a9088" }}>{e.day} · {e.time}</div>
                  </div>
                  <Avatar member={e.member} size={22} />
                </div>
              ))}
              {filteredEvents.length === 0 && <p style={{ fontSize: 13, color: "#9a9088", textAlign: "center", padding: "12px 0" }}>No events for this person</p>}
            </div>
          </Widget>

          {/* Birthdays */}
          <Widget title="Birthdays & Occasions" icon="🎂" accent="#c45e3e" delay={120} action={() => {}}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {BIRTHDAYS.map((b, i) => {
                const days = Math.round((b.date - TODAY) / 86400000);
                const urgent = days <= 7;
                return (
                  <div key={i} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 8px" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: urgent ? "#fdeee9" : "#f7f4ef", border: `1px solid ${urgent ? "#c45e3e44" : "#ede9e3"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: 15 }}>🎂</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "#2a2520" }}>{b.name} <span style={{ fontSize: 11, color: "#9a9088", fontWeight: 400 }}>turns {b.age}</span></div>
                      <div style={{ fontSize: 11, color: urgent ? "#c45e3e" : "#9a9088", fontWeight: urgent ? 600 : 400 }}>{days === 0 ? "🎉 Today!" : days === 1 ? "Tomorrow!" : `In ${days} days`}</div>
                    </div>
                    {urgent && <span className="urgent-badge" style={{ fontSize: 10, background: "#fdeee9", color: "#c45e3e", padding: "3px 8px", borderRadius: 20, fontWeight: 600 }}>Soon!</span>}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 12, padding: "10px 12px", background: "#f7f4ef", borderRadius: 10 }}>
              <div style={{ fontSize: 11, color: "#9a9088" }}>Gift ideas for Grandma Rose</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: "#2a2520", marginTop: 2 }}>🌸 Garden centre voucher · 📚 Books · 🍫 Hamper</div>
            </div>
          </Widget>

          {/* Shopping */}
          <Widget title="Shopping List" icon="🛒" accent="#c17d2a" delay={180} action={() => {}} actionLabel="Full list">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: "#9a9088" }}>{doneShop} of {shopping.length} items done</span>
              <div className="prog-bar" style={{ width: 90 }}><div className="prog-fill" style={{ width: `${(doneShop / shopping.length) * 100}%`, background: "#c17d2a" }} /></div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {shopping.map((item) => (
                <label key={item.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 8px", cursor: "pointer" }}>
                  <input type="checkbox" className="chk" checked={item.done} onChange={() => toggleShop(item.id)}
                    style={{ width: 16, height: 16, accentColor: "#c17d2a", flexShrink: 0, cursor: "pointer" }} />
                  <span style={{ flex: 1, fontSize: 13, color: "#2a2520", transition: "all .15s", textDecoration: item.done ? "line-through" : "none", opacity: item.done ? 0.4 : 1 }}>{item.name}</span>
                  {item.who && <Avatar member={item.who} size={20} />}
                </label>
              ))}
            </div>
            <button style={{ width: "100%", marginTop: 10, padding: "8px", border: "1px dashed #d4cfc8", borderRadius: 9, background: "transparent", fontSize: 12, color: "#9a9088", cursor: "pointer" }}>+ Add item</button>
          </Widget>

          {/* Health */}
          <Widget title="Health & Doctors" icon="🩺" accent="#c45e3e" delay={240} action={() => {}}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {HEALTH.map((h, i) => (
                <div key={i} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", background: h.urgent ? h.bg + "88" : "#f7f4ef", borderRadius: 10, border: h.urgent ? `1px solid ${h.color}33` : "1px solid transparent" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: h.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: h.color }}>{h.name}</div>
                    <div style={{ fontSize: 12, color: "#2a2520" }}>{h.item}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: h.urgent ? h.color : "#9a9088", whiteSpace: "nowrap" }}>{h.due}</span>
                </div>
              ))}
            </div>
            <button style={{ width: "100%", marginTop: 10, padding: "8px", border: "1px solid #ede9e3", borderRadius: 9, background: "#fff", fontSize: 12, color: "#7a6f66", cursor: "pointer", fontWeight: 500 }}>+ Book appointment</button>
          </Widget>

          {/* Chores & Tasks */}
          <Widget title="Chores & Tasks" icon="✅" accent="#4a7c59" delay={300} action={() => {}}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 12 }}>
              {FAMILY.map((m) => {
                const memberTasks = tasks.filter((t) => t.member === m.id);
                const done = memberTasks.filter((t) => t.done).length;
                const pts = memberTasks.filter((t) => t.done).reduce((s, t) => s + t.points, 0);
                return (
                  <div key={m.id} style={{ background: m.bg + "88", border: `1px solid ${m.color}28`, borderRadius: 10, padding: "8px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <Avatar member={m.id} size={20} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: m.color }}>{m.name}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#7a6f66" }}>{done}/{memberTasks.length} done · <span style={{ color: "#c17d2a", fontWeight: 600 }}>{pts}pts</span></div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {tasks.map((t) => (
                <label key={t.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 8px", cursor: "pointer" }}>
                  <input type="checkbox" className="chk" checked={t.done} onChange={() => toggleTask(t.id)}
                    style={{ width: 15, height: 15, accentColor: "#4a7c59", flexShrink: 0, cursor: "pointer" }} />
                  <span style={{ flex: 1, fontSize: 13, color: "#2a2520", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.4 : 1, transition: "all .15s" }}>{t.text}</span>
                  <Avatar member={t.member} size={20} />
                  <span style={{ fontSize: 10, color: "#c17d2a", fontWeight: 600, background: "#fdf0dc", padding: "2px 6px", borderRadius: 10 }}>+{t.points}</span>
                </label>
              ))}
            </div>
          </Widget>

          {/* Travel */}
          <Widget title="Travel Planner" icon="✈️" accent="#4a7c59" delay={360} action={() => {}}>
            <div style={{ background: "linear-gradient(135deg, #e8f4f8 0%, #e8f0ea 100%)", borderRadius: 12, padding: "14px 16px", marginBottom: 12, border: "1px solid #c5d9c9" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 15, fontFamily: "'Lora',Georgia,serif", fontWeight: 600, color: "#2a2520" }}>{TRAVEL.name}</div>
                  <div style={{ fontSize: 12, color: "#4a7c59", fontWeight: 500, marginTop: 2 }}>📍 {TRAVEL.dest}</div>
                  <div style={{ fontSize: 11, color: "#7a6f66", marginTop: 2 }}>🗓 {TRAVEL.dates}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: "#4a7c59", lineHeight: 1, fontFamily: "'Lora',Georgia,serif" }}>{TRAVEL.daysLeft}</div>
                  <div style={{ fontSize: 10, color: "#7a6f66" }}>days to go</div>
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: "#7a6f66" }}>Packing progress</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#4a7c59" }}>{TRAVEL.packed}/{TRAVEL.total} items</span>
                </div>
                <div className="prog-bar"><div className="prog-fill" style={{ width: `${(TRAVEL.packed / TRAVEL.total) * 100}%`, background: "#4a7c59" }} /></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ flex: 1, padding: "8px", border: "1px solid #c5d9c9", borderRadius: 9, background: "#e8f0ea", fontSize: 12, color: "#4a7c59", cursor: "pointer", fontWeight: 500 }}>📋 Packing list</button>
              <button style={{ flex: 1, padding: "8px", border: "1px solid #ede9e3", borderRadius: 9, background: "#fff", fontSize: 12, color: "#7a6f66", cursor: "pointer", fontWeight: 500 }}>🗺 Itinerary</button>
            </div>
          </Widget>

        </div>

        {/* Footer */}
        <div style={{ marginTop: 20, textAlign: "center", fontSize: 11, color: "#b8b0a6", animation: "fadeUp .5s .4s ease both" }}>
          Last synced just now · All family members online 🟢
        </div>
      </div>
    </div>
  );
}
