const $ = s => document.querySelector(s);
const app = $("#app");
document.getElementById("yr").textContent = new Date().getFullYear();
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");

const driveId = u => { const m = (u||"").match(/folders\/([\w-]+)/) || (u||"").match(/[?&]id=([\w-]+)/); return m ? m[1] : null; };
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

/* Show 1st-year subjects first and 4th-year subjects last in Topics, Quizzes and Mock lists */
(function () {
  const first = ["pos","alg","ip","st1","spss","calc1","la"], last = ["es","as","doe2","st2","mva","bio","glm"];
  const rank = id => first.includes(id) ? first.indexOf(id) - 100 : last.includes(id) ? 100 + last.indexOf(id) : 0;
  [TOPICS, QZ, MOCKS].forEach(a => { const o = a.slice(); o.sort((x, y) => rank(x.id) - rank(y.id) || o.indexOf(x) - o.indexOf(y)); a.splice(0, a.length, ...o); });
})();
/* Merge practice entries that share an id, and list practice courses year by year */
(function () {
  const m = [];
  PRACTICE.forEach(e => { const f = m.find(x => x.id === e.id); if (f) f.items = f.items.concat(e.items); else m.push({ id: e.id, name: e.name, items: e.items.slice() }); });
  const order = ["pos","alg","ip","st1","spss","calc1","la","eng","aw","pd","tos","stata","calc","micro","reg","nm","real","macro","db","doe","inf","sim","lp","stoch","dem","sas","reg2","es","as","doe2","st2","mva","bio","glm","rm"];
  const r = id => order.includes(id) ? order.indexOf(id) : 99;
  m.sort((a, b) => r(a.id) - r(b.id));
  PRACTICE.splice(0, PRACTICE.length, ...m);
})();
let timerHandle = null;

function chartSVG() {
  // normal curve, histogram bars, scatter dots and regression line (decorative)
  const W=900,H=300,base=250,cx=450;
  const f = x => Math.exp(-((x-cx)**2)/(2*110*110));
  let pts=[]; for(let x=40;x<=860;x+=10) pts.push([x, base-f(x)*190]);
  const line = pts.map((p,i)=>(i?"L":"M")+p[0]+" "+p[1].toFixed(1)).join(" ");
  let bars=""; for(let i=0;i<20;i++){const x=70+i*39,h=f(x+19)*175+6;bars+=`<rect class="bar" x="${x}" y="${base-h}" width="35" height="${h}" rx="3" style="animation-delay:${(i*.06).toFixed(2)}s"/>`;}
  let dots=""; for(let i=0;i<28;i++){const x=90+i*28.5,y=base-30-(i*5.2)+Math.sin(i*2.7)*28-Math.cos(i*1.3)*14;dots+=`<circle class="dot" cx="${x}" cy="${y.toFixed(1)}" r="4" style="animation-delay:${(2+i*.05).toFixed(2)}s"/>`;}
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Decorative normal distribution with histogram, scatter plot and regression line">
    ${bars}<path class="area" d="${line} L860 ${base} L40 ${base} Z"/>
    <line class="tick" x1="${cx}" y1="40" x2="${cx}" y2="${base}"/><line class="tick" x1="${cx-110}" y1="${base-115}" x2="${cx-110}" y2="${base}"/><line class="tick" x1="${cx+110}" y1="${base-115}" x2="${cx+110}" y2="${base}"/>
    <path class="curve" d="${line}"/>${dots}<line class="reg" x1="80" y1="${base-18}" x2="830" y2="${base-150}"/>
    <line class="axis" x1="30" y1="${base}" x2="870" y2="${base}"/>
    <text x="${cx-6}" y="${base+24}">μ</text><text x="${cx-118}" y="${base+24}">μ−σ</text><text x="${cx+96}" y="${base+24}">μ+σ</text><text x="${cx+130}" y="60">f(x)</text>
  </svg>`;
}
function siteCounts() {
  let courses=0, sems=0;
  LIBRARY.forEach(y => y.semesters.forEach(s => { sems++; courses += s.courses.length; }));
  return { courses, sems, topics: TOPICS.reduce((n,s)=>n+s.topics.length,0), qs: QZ.reduce((n,s)=>n+s.topics.length*20,0) + MOCKS.reduce((n,s)=>n+s.questions.length,0) };
}

const routes = {
  home, library, curriculum, cgpa, routine, bus, cover, topics, prevq, quizzes, mocks, practice, about,
};

function router() {
  setHH();
  clearInterval(timerHandle);
  const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  const fn = routes[parts[0]] || home;
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + parts[0]));
  $("#nav").classList.remove("open");
  app.className = "";
  document.body.classList.toggle("is-home", fn === home);
  fn(parts.slice(1));
  try { addSearch(parts); } catch (e) { console.error(e); }
  window.scrollTo(0, 0);
}
function setHH(){const t=document.querySelector(".top");if(t)document.documentElement.style.setProperty("--hh",t.offsetHeight+"px")}
window.addEventListener("resize", setHH);window.addEventListener("load", setHH);
window.addEventListener("hashchange", router);
router();

/* ---------- SEARCH BOX for every list page (live filter, English + Bangla) ----------
   addSearch() runs after each route renders. It adds a search box to list pages (Topics, Quiz, Mock, Practice,
   Previous Questions, Curriculum, Library semesters) and hides cards / rows / problems that do not match.
   Every word typed must match (title + hidden keywords such as topic names). Bangla words are matched through BN_ALIAS. */
function addSearch(parts) {
  const r = parts[0], n = parts.length - 1;
  const on = (r === "topics" && n === 0) || (r === "quizzes" && n <= 1 && parts[1] !== "mock") || (r === "mocks" && n === 0) ||
    (r === "practice" && n <= 1) || (r === "prevq" && n === 0) || r === "curriculum" || (r === "library" && n === 1);
  if (!on || app.querySelector("#ts, .libsearch, .ss-search")) return;
  const BN_ALIAS = {
    "পরিসংখ্যান": "statistics statistical", "সম্ভাব্যতা": "probability", "সম্ভাবনা": "probability", "কুইজ": "quiz", "প্র্যাকটিস": "practice", "অনুশীলন": "practice",
    "গণিত": "mathematics math calculus", "ক্যালকুলাস": "calculus", "বীজগণিত": "algebra", "ম্যাট্রিক্স": "matrix matrices", "রৈখিক": "linear", "নমুনা": "sample sampling",
    "বণ্টন": "distribution", "বন্টন": "distribution", "গড়": "mean average", "মধ্যক": "median", "মধ্যমা": "median", "প্রচুরক": "mode", "ভেদাঙ্ক": "variance", "বিচ্যুতি": "deviation",
    "রিগ্রেশন": "regression", "সহ-সম্পর্ক": "correlation", "সহসম্পর্ক": "correlation", "সম্পর্ক": "correlation", "অনুমান": "estimation inference", "পরীক্ষা": "test exam mock",
    "মক": "mock", "প্রশ্ন": "question questions", "জনমিতি": "demography", "জীব": "bio biostatistics", "ডেটা": "data", "ডাটা": "data", "সিমুলেশন": "simulation", "ইংরেজি": "english",
    "ইতিহাস": "history", "পরীক্ষণ": "experiment experiments", "নকশা": "design", "পরিকল্পনা": "design", "সময়": "time series", "সূচক": "index", "কম্পিউটার": "computer programming",
    "ডাটাবেজ": "database", "ডেটাবেস": "database", "গবেষণা": "research", "পদ্ধতি": "method methods", "তত্ত্ব": "theory", "ল্যাব": "lab", "ভাইভা": "viva", "বছর": "year", "সেমিস্টার": "semester",
    "প্রথম": "1st first", "দ্বিতীয়": "2nd second", "তৃতীয়": "3rd third", "চতুর্থ": "4th fourth", "অধ্যায়": "chapter", "বিষয়": "topic", "মডেল": "model models", "চলক": "variable"
  };
  const fold = t => String(t || "").normalize("NFC").toLowerCase().replace(/[‌‍]/g, "").replace(/\s+/g, " ");
  const items = [];
  const add = (el, host, extra) => items.push({ el, host, txt: fold(el.textContent + " " + (extra || "")) });
  const kwFor = el => {
    const id = ((el.getAttribute("href") || "").match(/^#\/(topics|quizzes|practice|mocks)\/([\w-]+)$/) || [])[2];
    if (!id) return "";
    let k = "";
    const t = typeof TOPICS !== "undefined" && TOPICS.find(x => x.id === id);
    if (t) k += " " + t.topics.map(x => x.title + " " + (x.chapter || "")).join(" ");
    const q = typeof QZ !== "undefined" && QZ.find(x => x.id === id); if (q) k += " " + q.topics.map(x => x.t).join(" ");
    const c = window.CHAPTERS && window.CHAPTERS[id]; if (c) k += " " + c.map(x => x.n).join(" ");
    const pr = typeof PRACTICE !== "undefined" && PRACTICE.find(x => x.id === id); if (pr && r === "practice") k += " " + pr.items.map(x => x.q).join(" ");
    if (window.COURSE_SEM && COURSE_SEM[id]) { const c2 = COURSE_SEM[id]; k += " semester " + c2 + " year " + c2[0]; }
    return k;
  };
  app.querySelectorAll(".card:not(.homegrid .card)").forEach(el => add(el, el.closest(".sem-group"), kwFor(el)));
  app.querySelectorAll("tr.crow").forEach(el => add(el, el.closest(".panel.cur")));
  app.querySelectorAll("div.q").forEach(el => add(el, null));
  if (!items.length) return;
  const box = document.createElement("div");
  box.className = "ss-search";
  box.innerHTML = `<input class="search" type="search" id="ssq" autocomplete="off" placeholder="Search… / খুঁজুন…" aria-label="Search this page"><div class="note ss-none" hidden>No match found. / কিছু পাওয়া যায়নি।</div>`;
  const anchor = app.querySelector("h1") ? (app.querySelector("h1").nextElementSibling && app.querySelector("h1").nextElementSibling.tagName === "P" ? app.querySelector("h1").nextElementSibling : app.querySelector("h1")) : app.firstElementChild;
  const base = anchor.closest(".title-art") || anchor;
  base.insertAdjacentElement("afterend", box);
  const none = box.querySelector(".ss-none"), inp = box.querySelector("input");
  const expand = w => { let alts = [w]; Object.keys(BN_ALIAS).forEach(k => { if (w.includes(fold(k))) alts = alts.concat(BN_ALIAS[k].split(" ")); }); return alts; };
  inp.addEventListener("input", () => {
    const words = fold(inp.value).trim().split(" ").filter(Boolean).map(expand);
    let shown = 0;
    items.forEach(it => { const m = words.every(alts => alts.some(a => it.txt.includes(a))); it.el.style.display = m ? "" : "none"; if (m) shown++; });
    const hosts = new Set(items.map(i => i.host).filter(Boolean));
    hosts.forEach(h => { h.style.display = !words.length || [...h.querySelectorAll(".card, tr.crow")].some(c => c.style.display !== "none") ? "" : "none"; });
    none.hidden = shown > 0 || !words.length;
  });
}

/* ---------- HOME ---------- */
/* Home cards: one per navigator option (icons are reused from the nav bar) */
function homeCards() {
  const HOME_DESC = {
  "#/library": "Notes, slides, books and past questions for every course, organised by year and semester.",
  "#/curriculum": "All 8 semesters: every course with its type and credit, plus semester totals.",
  "#/cgpa": "Work out your semester GPA and running CGPA in a few taps.",
  "#/routine": "Semester-wise weekly class routine with time, room and teacher.",
  "#/bus": "University bus timings grouped by hour, with routes and pick-up points.",
  "#/cover": "Fill in a form and download an assignment cover page as DOCX or PDF.",
  "#/topics": "Clear, exam-focused explanations with formulas and examples.",
  "#/prevq": "Past question papers for each course, ready to open.",
  "#/quizzes": "Auto-graded quizzes with instant score and explanations.",
  "#/mocks": "Timed 20-question mock tests, grouped by semester.",
  "#/practice": "Practice problems with hide/show answers.",
  "#/about": "What StatSphere offers, and who made it."
};
  return [...document.querySelectorAll("#nav a")].filter(a => HOME_DESC[a.getAttribute("href")]).map(a => {
    const h = a.getAttribute("href"), ico = a.querySelector("i"), name = [...a.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim();
    return `<a class="card" href="${h}"><div class="ico">${ico ? ico.innerHTML : ""}</div><h3>${name}</h3><p>${HOME_DESC[h]}</p></a>`;
  }).join("");
}

function home() {
  const c = siteCounts();
  app.innerHTML = `
  <section class="hero">
    <span class="sym-float s1">Σ</span><span class="sym-float s2">σ</span><span class="sym-float s3">x̄</span><span class="sym-float s4">∫</span><span class="sym-float s5">μ</span>
    <div class="by">${SITE.by}</div>
    <h1>Stat<span>Sphere</span></h1>
    <p>${SITE.tagline}</p>
    <div class="eq">f(x) = 1/(σ√2π) · e<sup>−(x−μ)²/2σ²</sup></div><br>
    <div class="btns"><a class="btn" href="#/library">Browse Resources</a><a class="btn alt" href="#/quizzes">Take a Quiz</a></div>
    ${chartSVG()}
  </section>
  <div class="stats">
    <div class="stat"><b data-count="${c.courses}">0</b><span>Courses &amp; folders</span></div>
    <div class="stat"><b data-count="${c.sems}">0</b><span>Semesters</span></div>
    <div class="stat"><b data-count="${c.topics}">0</b><span>Topic explanations</span></div>
    <div class="stat"><b data-count="${c.qs}">0</b><span>Quiz questions</span></div>
  </div>
  <div class="grid homegrid">
    ${homeCards()}
  </div>`;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in");
    const b = e.target.querySelector("b[data-count]"); if (!b) return;
    const to = +b.dataset.count, t0 = performance.now();
    const step = t => { const k = Math.min((t - t0) / 1100, 1); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString(); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .3 }) : null;
  app.querySelectorAll(".stat, .homegrid .card").forEach((el, i) => { el.style.setProperty("--d", (i % 4) * 90 + "ms"); io ? io.observe(el) : (el.classList.add("in"), el.querySelector("b[data-count]") && (el.querySelector("b").textContent = el.querySelector("b").dataset.count)); });
  app.querySelectorAll(".homegrid .card, .stat").forEach(el => el.addEventListener("pointerdown", () => el.classList.add("press")));
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    app.querySelectorAll(".homegrid .card").forEach(el => {
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 10 + "deg"); el.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 8 + "deg"); });
      el.addEventListener("pointerleave", () => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); });
    });
  }
  document.addEventListener("pointerup", () => app.querySelectorAll(".press").forEach(el => el.classList.remove("press")), { once: true });
}

/* ---------- BUS SCHEDULE ---------- */
/* Data lives in data/bus.js. Trips are grouped by hour of the day; URL: #/bus/morning | afternoon | evening | all. */
function bus(p) {
  const PERIODS = [["all", "All day"], ["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening & night"]];
  let per = p && p[0]; if (!PERIODS.some(x => x[0] === per)) per = "all";
  const mins = (t, am) => { const [h, m] = t.split(":").map(Number); return (am ? h : (h < 8 ? h + 12 : h === 12 ? 12 : h + 12)) * 60 + m; };
  const fmt = t => { const h = Math.floor(t / 60), m = t % 60; return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  const hourLbl = h => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
  const trips = [];
  BUS.buses.forEach(b => b.trips.forEach(x => {
    const [slot, campus, start, from, route] = x, morning = slot === "Morning";
    if (start) trips.push({ t: mins(start, true), b, kind: "pick", from, route, campus: campus ? fmt(mins(campus, true)) : "" });
    else trips.push({ t: mins(campus, morning), b, kind: "dep", route, slot });
  }));
  const group = x => x.t < 12 * 60 ? "morning" : x.t < 16 * 60 ? "afternoon" : "evening";
  const list = trips.filter(x => per === "all" || group(x) === per).sort((a, c) => a.t - c.t || a.b.name.localeCompare(c.b.name, undefined, { numeric: true }));
  const hours = [...new Set(list.map(x => Math.floor(x.t / 60)))];
  app.innerHTML = `<h1>🚌 Bus Schedule</h1>
    <p>Find your bus by time. Each hour lists the buses running then: <b>Pick-up</b> trips start at a stop and go to campus, <b>Campus</b> trips leave campus.</p>
    <div class="tabs" role="tablist" aria-label="Part of the day">${PERIODS.map(x => `<a class="tab ${x[0] === per ? "on" : ""}" role="tab" aria-selected="${x[0] === per}" href="#/bus/${x[0]}">${x[1]}</a>`).join("")}</div>
    <div class="bus-hours">${hours.map(h => { const g = list.filter(x => Math.floor(x.t / 60) === h); return `<section class="bus-hour"><h2>${hourLbl(h)}<span class="bus-n">${g.length} bus${g.length > 1 ? "es" : ""}</span></h2>
      ${g.map(x => `<div class="bus-trip"><div class="bus-head"><span class="bus-time">${fmt(x.t)}</span><span class="bus-who"><b>${esc(x.b.name)}</b><small>${esc(x.b.type)}</small></span><span class="ty ${x.kind === "pick" ? "ty-theory" : "ty-lab"}">${x.kind === "pick" ? "Pick-up: " + esc(x.from) : "From Campus"}</span></div>
        <p class="bus-route">${esc(x.route)}</p>${x.campus ? `<p class="bus-sub">Bus leaves campus at ${x.campus} for this pick-up.</p>` : ""}</div>`).join("")}</section>`; }).join("")}</div>
    <section class="bus-notes" aria-label="Important notes"><h2>📌 Important Notes</h2>
      <ul>${BUS.notes.map(n => `<li><span class="bn-ico" aria-hidden="true">${n[0]}</span><span>${esc(n[1]).replace(/(\d{1,2}:\d{2} [AP]M)/g, "<b>$1</b>")}</span></li>`).join("")}</ul>
      ${BUS.library.length ? `<div class="bus-lib"><span class="bn-ico" aria-hidden="true">📚</span><div><b>Library route</b><div class="bus-libr">${BUS.library.map(esc).join('<span class="bus-arr"> → </span>')}</div></div></div>` : ""}
      <div class="bus-eff">Schedule effective from <b>${esc(BUS.effective)}</b></div></section>`;
}

/* ---------- CLASS ROUTINE ---------- */
/* Data lives in data/routine.js. URL: #/routine/1-2 opens that semester; #/routine opens the last one you viewed. */
function routine(p) {
  const sems = ROUTINE.semesters;
  let code = p && p[0];
  if (!sems.some(s => s.code === code)) {
    code = null;
    try { code = localStorage.getItem("ss-routine"); } catch (e) {}
    if (!sems.some(s => s.code === code)) code = sems[0].code;
  } else {
    try { localStorage.setItem("ss-routine", code); } catch (e) {}
  }
  const sem = sems.find(s => s.code === code);
  const todayName = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()];
  const toMin = t => { const [h, m] = t.trim().split(":").map(Number); return (h < 8 ? h + 12 : h) * 60 + m; };
  const periods = x => { const [a, b] = x[0].split(/\s*[–-]\s*/); return Math.max(1, Math.round((toMin(b) - toMin(a) + 5) / 55)); };
  const hours = sem.days.reduce((n, d) => n + d.slots.reduce((k, x) => k + periods(x), 0), 0);
  const courses = new Set(sem.days.flatMap(d => d.slots.map(x => x[2]))).size;
  const noTeacher = sem.days.some(d => d.slots.some(x => !x[4]));
  const isLab = x => /lab/i.test(x[3]);
  app.innerHTML = `<h1>🗓️ Class Routine</h1>
    <div class="rt-layout"><aside class="rt-side"><section class="exam-cd" aria-label="Semester final exam countdown" aria-live="off"><div class="cd-h">⏳ Semester Final Exam</div><div id="exam-cd"></div></section>
    <section class="imp-dates" aria-label="Important dates"><h2>📌 Important Dates</h2><dl>${(ROUTINE.dates || []).map(d => `<div class="imp-row"><dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd></div>`).join("")}</dl></section></aside>
    <div class="rt-main-col">
    <p>Choose your semester to see the weekly schedule: day, time, room and course teacher.</p>
    <div class="rt-meta"><span class="tag">${esc(ROUTINE.dept)}</span><span class="tag">Effective from ${esc(ROUTINE.effective)}</span></div>
    <div class="tabs rt-tabs" role="tablist" aria-label="Select semester">${sems.map(s => `<a class="tab ${s.code === code ? "on" : ""}" role="tab" aria-selected="${s.code === code}" href="#/routine/${s.code}">${esc(s.short)}</a>`).join("")}</div>
    <h2 class="rt-title">${esc(sem.label)}</h2>
    <div class="stats cur-sum rt-sum"><div class="stat"><b>${courses}</b><span>Courses</span></div><div class="stat"><b>${hours}</b><span>Class hours / week</span></div><div class="stat"><b>${sem.days.length}</b><span>Class days</span></div></div>
    <div class="rt-days">${sem.days.map(d => `<section class="rt-day${d.day === todayName ? " today" : ""}"><h3>${esc(d.day)}${d.day === todayName ? `<span class="rt-today">Today</span>` : ""}</h3>
      ${d.slots.map(x => `<div class="rt-slot"><div class="rt-time">${esc(x[0])}</div><div class="rt-main"><div class="rt-code">${esc(x[2])} <span class="ty ${isLab(x) ? "ty-lab" : "ty-theory"}">${isLab(x) ? "Lab" : "Theory"}</span></div><div class="rt-name">${esc(x[3])}</div><div class="rt-teacher${x[4] ? "" : " none"}">${x[4] ? esc(x[4]) : "Teacher not given in routine"}</div></div><div class="rt-room" title="Room">${esc(x[1])}</div></div>`).join("")}</section>`).join("")}</div>
    ${noTeacher ? `<div class="note">Teacher is shown as “not given in routine” for courses taught by other departments.</div>` : ""}`;
  startExamCountdown();
}

var examTimer = null;
function startExamCountdown() {
  clearInterval(examTimer);
  const el = document.getElementById("exam-cd");
  if (!el) return;
  const target = new Date(2027, 3, 27, 0, 0, 0).getTime();
  const tick = () => {
    const box = document.getElementById("exam-cd");
    if (!box) { clearInterval(examTimer); return; }
    let ms = target - Date.now();
    if (ms <= 0) { box.innerHTML = `<span class="cd-msg">Semester final exams have started. Best of luck!</span>`; clearInterval(examTimer); return; }
    const t = Math.floor(ms / 1000), d = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60;
    const u = (n, l) => `<span class="cd-u"><b>${n}</b> ${l}</span>`;
    box.innerHTML = u(d, d === 1 ? "day" : "days") + u(h, h === 1 ? "hour" : "hours") + u(m, m === 1 ? "minute" : "minutes") + u(sec, sec === 1 ? "second" : "seconds") + `<span class="cd-tail">left for semester final exam</span>`;
  };
  tick();
  examTimer = setInterval(tick, 1000);
}

/* ---------- LIBRARY ---------- */
function libNorm(t) { return String(t).toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g," ").trim(); }
function libArt(name, code) {
  const n = libNorm(name);
  if (/question|previous/.test(n)) return `<span class="cart libico">📝</span>`;
  if (/table/.test(n)) return `<span class="cart libico">📊</span>`;
  if (/field work|project/.test(n)) return `<span class="cart libico">🗂️</span>`;
  const ids = Object.keys(COURSE_SEM).filter(i => COURSE_SEM[i] === code);
  const names = {}; (typeof TOPICS !== "undefined" ? TOPICS : []).forEach(t => names[t.id] = libNorm(t.name));
  let id = ids.find(i => names[i] === n) || ids.find(i => names[i] && (names[i].includes(n) || n.includes(names[i])));
  if (!id) { const w = n.split(" ").filter(x => x.length > 3); id = ids.find(i => names[i] && w.some(x => names[i].includes(x))); }
  return id ? courseArt(id) : `<span class="cart libico">📁</span>`;
}
function prevqArt(code) {
  const [y, s] = code.split("-").map(Number);
  const col = ["#0ea5e9", "#8b5cf6", "#14b8a6", "#f59e0b"][y - 1], dk = ["#0369a1", "#6d28d9", "#0f766e", "#b45309"][y - 1];
  const motif = [
    `<path d="M12 33l9-9 3 3-9 9-4 1z" fill="#fde68a" stroke="${dk}" stroke-width="1.2" stroke-linejoin="round"/><path d="M21 24l3-3 3 3-3 3z" fill="#f9a8d4" stroke="${dk}" stroke-width="1.2"/><path d="M28 33h6M28 36h4" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/>`,
    `<rect x="12" y="29" width="4" height="7" fill="${col}"/><rect x="18" y="24" width="4" height="12" fill="${dk}"/><rect x="24" y="27" width="4" height="9" fill="${col}"/><rect x="30" y="21" width="4" height="15" fill="${dk}"/><path d="M11 36.5h24" stroke="${dk}" stroke-width="1.2"/>`,
    `<path d="M10 36c4 0 4-14 9-14s5 14 9 14 4-8 7-8" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/><path d="M10 36.5h26" stroke="${dk}" stroke-width="1.2"/><circle cx="19" cy="22" r="2" fill="${dk}"/>`,
    `<path d="M23 21l12 5-12 5-12-5z" fill="${dk}"/><path d="M16 29v5c4 3 12 3 16 0v-5l-8 3.5z" fill="${col}"/><path d="M35 26v7" stroke="${dk}" stroke-width="1.4"/><circle cx="35" cy="34" r="1.5" fill="#fde68a"/>`
  ][y - 1];
  return `<svg class="cart prevart" viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="3" width="32" height="40" rx="3" fill="#fff" stroke="${dk}" stroke-width="1.8"/><rect x="6" y="3" width="32" height="9" rx="3" fill="${col}"/><rect x="6" y="9" width="32" height="3" fill="${col}"/><text x="22" y="10.2" text-anchor="middle" font-size="6.5" font-weight="800" fill="#fff" font-family="Arial,sans-serif">YEAR ${y}</text>${motif}<circle cx="37" cy="38" r="8" fill="${dk}" stroke="#fff" stroke-width="1.6"/><text x="37" y="41.6" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Arial,sans-serif">S${s}</text></svg>`;
}
function prevq(p) {
  const x = p[0] && PREVQ.find(q => q.code === p[0]);
  if (x) {
    const id = driveId(x.drive);
    app.innerHTML = `<div class="crumb"><a href="#/prevq">Previous Questions</a> › ${esc(x.name)}</div>
      <h1>${esc(x.name)}</h1>
      ${x.drive ? `<a class="btn" target="_blank" rel="noopener" href="${esc(x.drive)}">Open in Google Drive ↗</a>`
        : `<div class="note">The Drive folder for this semester is not ready yet. It will be added soon.</div><span class="btn disabled" aria-disabled="true">Drive link coming soon</span>`}
      ${id ? `<iframe class="drive" src="https://drive.google.com/embeddedfolderview?id=${id}#list"></iframe>` : ""}`;
    return;
  }
  app.innerHTML = `<h1>${navIco("prevq")} Previous Questions</h1>
    <div class="grid libgrid">${PREVQ.map(x => `<a class="card course" href="#/prevq/${x.code}">${prevqArt(x.code)}<div class="cbody"><h3>${esc(x.name)}</h3><p>${x.drive ? "Open question papers ›" : "Link coming soon"}</p></div></a>`).join("")}</div>`;
}
function library(p) {
  if (p[0]) return libSemester(p[0], p[1]);
  const q = (library.q || "").toLowerCase(), yf = library.yf || "all";
  const total = LIBRARY.reduce((a, y) => a + y.semesters.reduce((b, s) => b + s.courses.length, 0), 0);
  const ready = LIBRARY.reduce((a, y) => a + y.semesters.reduce((b, s) => b + s.courses.filter(c => c.drive).length, 0), 0);
  let main = "", shown = 0;
  LIBRARY.forEach(y => y.semesters.forEach(s => {
    if (yf !== "all" && y.year !== yf) return;
    const cs = s.courses.map((c, i) => [c, i]).filter(([c]) => !q || c.name.toLowerCase().includes(q));
    if (!cs.length) return; shown += cs.length;
    const lab = y.year.replace(" Year", "") + " Year · " + (s.code.endsWith("1") ? "1st" : "2nd") + " Semester";
    main += `<section class="sem-group" id="sem-${s.code}"><div class="sem-head"><h2><span class="yr">${y.year}</span> · ${s.code.endsWith("1") ? "1st" : "2nd"} Semester</h2><a class="pill" href="#/library/${s.code}">Semester ${s.code} · ${s.courses.length} items</a></div>
      <div class="grid libgrid">${cs.map(([c, i]) => `<a class="card course" href="#/library/${s.code}/${i}">${libArt(c.name, s.code)}<div class="cbody"><h3>${esc(c.name)}</h3><p>${c.drive ? "Folder linked ✓" : "Drive link coming soon"}</p></div></a>`).join("")}</div></section>`;
  }));
  if (!shown) main = `<div class="note">No resources match “${esc(library.q || "")}”.</div>`;
  const years = ["all"].concat(LIBRARY.map(y => y.year));
  app.innerHTML = `<div class="libpage"><div class="libmain"><h1>${navIco("library")} Resource Library</h1><p>Choose your year and semester. All files are stored in Google Drive and open in a new tab.</p>
    <div class="libbar"><input class="libsearch" type="search" placeholder="Search courses…" aria-label="Search courses" value="${esc(library.q || "")}">
    <div class="tabs">${years.map(v => `<a class="tab ${yf === v ? "on" : ""}" href="#/library" data-yf="${v}">${v === "all" ? "All years" : v}</a>`).join("")}</div></div>
    <div id="libres">${main}</div></div>
    <aside class="libside"><div class="panel"><h3>Quick links</h3>
      <a class="btn" target="_blank" rel="noopener" href="${SITE.driveRoot}">Open full Drive folder ↗</a>
      <div class="libstats"><div class="stat"><b>${total}</b><span>Folders</span></div><div class="stat"><b>${ready}</b><span>Linked</span></div></div></div>
      <div class="panel"><h3>Jump to semester</h3><div class="libjump">${LIBRARY.flatMap(y => y.semesters).map(s => `<a class="tag" href="#/library/${s.code}">${s.code}</a>`).join("")}</div></div>
      <div class="panel"><h3>Also on StatSphere</h3><a href="#/topics">${navIco("topics",20)} Topic explanations</a><a href="#/quizzes">${navIco("quizzes",20)} Quizzes</a><a href="#/practice">${navIco("practice",20)} Practice</a></div></aside></div>`;
  const inp = app.querySelector(".libsearch");
  inp.oninput = () => { library.q = inp.value; const pos = inp.selectionStart; library([]); const n = app.querySelector(".libsearch"); n.focus(); n.setSelectionRange(pos, pos); };
  app.querySelectorAll("[data-yf]").forEach(a => a.onclick = e => { e.preventDefault(); library.yf = a.dataset.yf; library([]); });
}
function libSemester(code, ci) {
  let sem, yr;
  LIBRARY.forEach(y => y.semesters.forEach(s => { if (s.code === code) { sem = s; yr = y; } }));
  if (!sem) return library([]);
  if (ci !== undefined && sem.courses[ci]) {
    const c = sem.courses[ci], id = driveId(c.drive);
    app.innerHTML = `<div class="crumb"><a href="#/library">Library</a> › <a href="#/library/${code}">${code}</a> › ${esc(c.name)}</div>
      <h1>${esc(c.name)}</h1>${c.note?`<p>${esc(c.note)}</p>`:""}
      ${c.drive ? `<a class="btn" target="_blank" rel="noopener" href="${c.drive}">Open in Google Drive ↗</a>`
        : `<div class="note">The Drive folder for this course is not ready yet. It will be added soon.</div><span class="btn disabled" aria-disabled="true">Drive link coming soon</span>`}
      ${id ? `<iframe class="drive" src="https://drive.google.com/embeddedfolderview?id=${id}#list"></iframe>` : ""}`;
    return;
  }
  app.innerHTML = `<div class="crumb"><a href="#/library">Library</a> › ${yr.year} › ${code}</div><h1>Semester ${code}</h1>
    <div class="grid libgrid">${sem.courses.map((c,i)=>`<a class="card course" href="#/library/${code}/${i}">${libArt(c.name, code)}<div class="cbody"><h3>${esc(c.name)}</h3><p>${c.drive?"Folder linked ✓":"Drive link coming soon"}</p></div></a>`).join("")}</div>
    ${sem.drive ? `<a class="btn alt" target="_blank" rel="noopener" href="${sem.drive}">Open ${esc(sem.folder)} in Drive ↗</a>` : `<a class="btn alt" target="_blank" rel="noopener" href="${SITE.driveRoot}">Open the main Drive folder ↗</a>`}`;
}

/* ---------- CURRICULUM ---------- */
function fc(v) { return v.toFixed(1); }
function curriculum(p) {
  const types = ["Theory","Lab","Viva-voce","Field Work","Project"], cls = t => "ty-" + t.toLowerCase().replace(/[^a-z]/g,"");
  const sel = p[0] || "all";
  let all = 0, sumT = {}, n = 0;
  CURRICULUM.forEach(y => y.semesters.forEach(s => { all += s.total; n++; s.courses.forEach(c => { if (!c[3]) sumT[c[1]] = (sumT[c[1]]||0) + c[2]; }); }));
  let h = `<h1>📋 Curriculum</h1><p>Every course of the 4-year B.Sc. (Hons.) in Statistics, year by year: course type and credit, with the credit total of each semester.</p>
   <div class="stats cur-sum"><div class="stat"><b>${n}</b><span>Semesters</span></div><div class="stat"><b>${fc(all)}</b><span>Total credits (sum of semester totals)</span></div>
   <div class="stat"><b>${fc(sumT["Theory"])}</b><span>Theory credits</span></div><div class="stat"><b>${fc(sumT["Lab"])}</b><span>Lab credits</span></div></div>
   <div class="tabs">${["all"].concat(CURRICULUM.map(y=>y.year)).map(v=>`<a class="tab ${sel===v?"on":""}" href="#/curriculum/${v==="all"?"all":encodeURIComponent(v)}">${v==="all"?"All years":v}</a>`).join("")}</div>
   <div class="legend">${types.map(t=>`<span class="ty ${cls(t)}">${t}</span>`).join("")}</div>`;
  const dsel = decodeURIComponent(sel);
  let gi = 0; const startIdx = new Map();
  CURRICULUM.forEach(y => y.semesters.forEach(s => { startIdx.set(s, gi); gi += s.courses.length; }));
  CURRICULUM.filter(y => sel === "all" || y.year === dsel).forEach(y => {
    h += `<h2>${y.year}</h2><div class="cgrid">`;
    y.semesters.forEach(s => {
      h += `<div class="panel cur"><h3><span class="tag">Semester ${s.code}</span></h3><div class="tblw"><table class="ctab"><thead><tr><th>Course</th><th>Type</th><th class="r">Credit</th></tr></thead><tbody>` +
        s.courses.map((c, k) => `<tr class="crow${c[3]?' optrow':''}" tabindex="0" role="button" data-i="${startIdx.get(s)+k}" data-sem="${s.code}" title="Open course content"><td>${esc(c[0])} <span class="sy">Syllabus ›</span></td><td><span class="ty ${cls(c[1])}">${c[1]}</span></td><td class="r">${fc(c[2])}</td></tr>`).join("") +
        `</tbody><tfoot><tr><td colspan="2">${s.totalOpt?"Total (without optional)":"Total"}</td><td class="r">${fc(s.total)}</td></tr>` +
        (s.totalOpt ? `<tr><td colspan="2">Total (with optional Comprehensive)</td><td class="r">${fc(s.totalOpt)}</td></tr>` : "") + `</tfoot></table></div></div>`;
    });
    h += `</div>`;
  });
  app.innerHTML = h;
  const open = el => showSyllabus(+el.dataset.i, el.dataset.sem);
  app.querySelectorAll("tr.crow").forEach(r => { r.onclick = () => open(r); r.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(r); } }; });
}
function showSyllabus(i, semCode) {
  const flat = []; CURRICULUM.forEach(y => y.semesters.forEach(s => s.courses.forEach(c => flat.push([c, s]))));
  const [c, s] = flat[i], d = (typeof SYLLABUS !== "undefined") && SYLLABUS[i];
  const cls = "ty-" + c[1].toLowerCase().replace(/[^a-z]/g,"");
  const fmtC = t => t.split(/(?<=[.;])\s+(?=[A-Z][A-Za-z0-9&,\/\-–() ]{2,80}:\s)/).map(x => { const m = x.match(/^([^:]{2,80}):\s+([\s\S]*)$/); return m ? `<p><b>${esc(m[1])}.</b> ${esc(m[2])}</p>` : `<p>${esc(x)}</p>`; }).join("");
  const prev = document.activeElement;
  const ov = document.createElement("div"); ov.className = "modal-ov";
  ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(c[0])}"><button class="modal-x" aria-label="Close">✕</button>
    <div class="mhead"><span class="tag">Semester ${s.code}</span> <span class="ty ${cls}">${c[1]}</span> <span class="tag">${fc(c[2])} credit${c[2]===1?"":"s"}</span>${c[3]?' <span class="tag">Optional</span>':""}</div>
    <h2>${esc(c[0])}</h2>${d ? `<div class="mcode">Course code: ${esc(d.code)}</div><h3>Course contents</h3><div class="mbody">${fmtC(d.contents)}</div>` + (d.books ? `<details class="mbooks"><summary>Recommended books</summary><div>${esc(d.books).replace(/\n/g,"<br>")}</div></details>` : "") : "<p>Syllabus not available.</p>"}</div>`;
  const close = () => { ov.remove(); document.body.classList.remove("noscroll"); document.removeEventListener("keydown", onKey); if (prev && prev.focus) prev.focus(); };
  const onKey = e => { if (e.key === "Escape") close(); };
  ov.onclick = e => { if (e.target === ov) close(); };
  ov.querySelector(".modal-x").onclick = close;
  document.addEventListener("keydown", onKey);
  document.body.classList.add("noscroll"); document.body.appendChild(ov); ov.querySelector(".modal-x").focus();
}

/* ---------- shared: courses grouped under Year / Semester ---------- */
function semGrouped(list, href, sub) {
  return SEM_GROUPS.map(g => {
    const cs = list.filter(c => COURSE_SEM[c.id] === g.code);
    if (!cs.length) return "";
    return `<section class="sem-group"><div class="sem-head"><h2><span class="yr">${g.label.split(" · ")[0]}</span> · ${g.label.split(" · ")[1]}</h2><span class="pill">Semester ${g.code} · ${cs.length} course${cs.length>1?"s":""}</span></div>
      <div class="grid">${cs.map(c=>`<a class="card course" href="${href(c)}">${courseArt(c.id)}<div class="cbody"><h3>${c.name}</h3><p>${sub(c)}</p></div></a>`).join("")}</div></section>`;
  }).join("");
}

/* ---------- TOPICS ---------- */
function topics(p) {
  if (p[0]) {
    const s = TOPICS.find(x => x.id === p[0]); if (!s) return topics([]);
    app.innerHTML = `<div class="crumb"><a href="#/topics">Topics</a> › ${s.name}</div><div class="title-art">${courseArt(s.id)}<h1>${s.name}</h1></div>
      <input class="search" id="ts" placeholder="Search in this subject…">
      <div id="tl">${s.topics.map((t,i)=>`<details class="tp" ${i===0?"open":""}><summary>${t.title}</summary>${t.body}</details>`).join("")}</div>
      ${QZ.some(x=>x.id===s.id)?`<a class="btn" href="#/quizzes/${s.id}">${navIco("quizzes",20)} Take topic-wise quizzes</a>`:""}`;
    $("#ts").oninput = e => { const v = e.target.value.toLowerCase(); document.querySelectorAll(".tp").forEach(d => { const m = d.textContent.toLowerCase().includes(v); d.style.display = m ? "" : "none"; if (v && m) d.open = true; }); };
    return;
  }
  app.innerHTML = `<h1>${navIco("topics")} Topic Explanations</h1><p>Pick a course from your semester. Every course lists its chapters and topics with worked examples and graphs.</p>
    ${semGrouped(TOPICS, c=>"#/topics/"+c.id, c=>c.topics.length+" topics")}`;
}

/* ---------- QUIZZES (course → topic → 20 questions: MCQ + True/False + Fill in the blank) ---------- */
const normAns = v => String(v).toLowerCase().replace(/[−–—]/g,"-").replace(/[\s,'"`.]+/g,"").replace(/^\$|\$$/g,"");
function buildTopicQuiz(top) {
  const L = [];
  (top.mcq||[]).forEach(r => { const ix = shuffle(r[1].map((_, i) => i)); L.push({ k:"mcq", q:r[0], o:ix.map(i => r[1][i]), a:ix.indexOf(r[2]), e:r[3] }); });
  (top.tf||[]).forEach(r => L.push({ k:"tf", q:r[0], a:r[1]?0:1, o:["True","False"], e:r[2] }));
  (top.fib||[]).forEach(r => L.push({ k:"fib", q:r[0], ans:String(r[1]).split("|"), e:r[2] }));
  return L;
}
function quizzes(p) {
  if (p[0] === "mock") { location.replace("#/mocks" + (p[1] ? "/" + p[1] : "")); return; }
  if (p[0] && p[1] !== undefined) {
    const c = QZ.find(x => x.id === p[0]), t = c && c.topics[+p[1]]; if (!t) return quizzes([p[0]]);
    return runQuiz({ name: t.t, course: c, ti: +p[1], questions: buildTopicQuiz(t) });
  }
  if (p[0]) {
    const c = QZ.find(x => x.id === p[0]); if (!c) return quizzes([]);
    app.innerHTML = `<div class="crumb"><a href="#/quizzes">Quizzes</a> › ${c.name}</div><div class="title-art">${courseArt(c.id)}<h1>${c.name}</h1></div>
      <p>Choose a topic. Each topic has its own quiz of 20 questions: 8 MCQ, 6 True/False and 6 Fill in the blank.</p>
      <div class="grid">${c.topics.map((t,i)=>`<a class="card tcard" href="#/quizzes/${c.id}/${i}"><div><h3>${t.t}</h3><div class="mixbar"><span class="tag">${(t.mcq||[]).length} MCQ</span><span class="tag">${(t.tf||[]).length} T/F</span><span class="tag">${(t.fib||[]).length} Fill-in</span></div></div><span class="n">${i+1}</span></a>`).join("")}</div>
      <a class="btn alt" href="#/topics/${c.id}">📖 Read the topic explanations first</a>`;
    return;
  }
  app.innerHTML = `<h1>${navIco("quizzes")} Quiz</h1><p>Pick your course, then a topic. Every topic has 20 questions (MCQ, True/False and Fill in the blank) with instant score and explanations.</p>
    ${semGrouped(QZ, c=>"#/quizzes/"+c.id, c=>c.topics.length+" topics · "+c.topics.length*20+" questions")}`;
}
/* ---------- MOCK TESTS (own section, grouped by semester) ---------- */
function mocks(p) {
  if (p[0]) return mock(p[0]);
  app.innerHTML = `<h1>${navIco("mocks")} Mock Tests</h1><p>Real exam practice: 20 questions, timed. Answers and explanations are shown after you submit (or when time is up). Pick your semester and course.</p>
    <div class="grid"><a class="card" href="#/mocks/all"><h3>Mock: Mixed</h3><p>20 random questions from all courses · 30 min</p></a></div>
    ${semGrouped(MOCKS, m=>"#/mocks/"+m.id, m=>m.questions.length+" questions · "+m.minutes+" min")}`;
}
function mock(id) {
  if (id === "all") return runQuiz({ name: "Mock Test: Mixed", questions: shuffle(MOCKS.flatMap(s => s.questions)).slice(0, 20) }, 30 * 60, true);
  const m = MOCKS.find(x => x.id === id); if (!m) return mocks([]);
  runQuiz({ name: "Mock Test: " + m.name, questions: m.questions }, (m.minutes || 30) * 60, true);
}
function runQuiz(s, seconds, isMock) {
  if (!s) return quizzes([]);
  const qs = isMock ? shuffle(s.questions) : s.questions.slice(), ans = {};
  const back = isMock ? `<a href="#/mocks">Mock Tests</a> › ${s.name}` : s.course ? `<a href="#/quizzes">Quizzes</a> › <a href="#/quizzes/${s.course.id}">${s.course.name}</a> › ${s.name}` : `<a href="#/quizzes">Quizzes</a> › ${s.name}`;
  let h = `<div class="crumb">${back}</div><h1>${s.name}</h1>${s.course?`<p>${s.course.name} · Topic ${s.ti+1} of ${s.course.topics.length} · ${qs.length} questions</p>`:""}${seconds?`<div class="timer" id="tm"></div>`:""}${isMock?`<p>${qs.length} questions · answers are shown after you submit. <span id="ansct"></span></p>`:""}`;
  const label = { mcq:"MCQ", tf:"TRUE / FALSE", fib:"FILL IN THE BLANK" };
  qs.forEach((q, i) => {
    const kind = q.k || "mcq", tag = q.k ? `<span class="qtype">${label[kind]}</span>` : "";
    let body;
    if (kind === "fib") body = `<input class="fib" type="text" autocomplete="off" spellcheck="false" placeholder="Type your answer" aria-label="Answer ${i+1}"><div class="fibans"></div>`;
    else if (kind === "tf") body = `<div class="tfrow">${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div>`;
    else body = q.o.map((o,j)=>`<button class="opt" data-j="${j}">${String.fromCharCode(65+j)}. ${q.k ? esc(o) : o}</button>`).join("");
    h += `<div class="q" data-i="${i}" data-k="${kind}"><p class="t">${i+1}. ${tag}${(q.k ? esc(q.q) : q.q).replace(/___+/g,"<b>_____</b>")}</p>${body}<div class="exp"></div></div>`; });
  h += `<button class="btn" id="sub">Submit &amp; see score</button><div id="res"></div>`;
  app.innerHTML = h;
  let done = false;
  const cnt = () => { const c = $("#ansct"); if (c) c.textContent = "Answered " + Object.keys(ans).length + " / " + qs.length; };
  app.querySelectorAll(".q").forEach(box => {
    box.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (done) return; box.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); ans[box.dataset.i] = +b.dataset.j; cnt(); });
    const inp = box.querySelector(".fib");
    if (inp) inp.oninput = () => { if (inp.value.trim()) ans[box.dataset.i] = inp.value; else delete ans[box.dataset.i]; cnt(); };
  });
  const finish = () => {
    if (done) return; done = true; clearInterval(timerHandle); let score = 0;
    app.querySelectorAll(".q").forEach(box => { const i = +box.dataset.i, q = qs[i], e = box.querySelector(".exp"); let ok;
      if (q.k === "fib") {
        const inp = box.querySelector(".fib"); inp.disabled = true;
        ok = ans[i] !== undefined && q.ans.some(a => normAns(a) === normAns(ans[i]));
        inp.classList.add(ok ? "right" : "wrong");
        box.querySelector(".fibans").innerHTML = ok ? "✔ Correct" : "✘ Correct answer: <b>" + esc(q.ans[0]) + "</b>";
      } else {
        const opts = box.querySelectorAll(".opt"); opts[q.a].classList.add("right");
        ok = ans[i] === q.a; if (!ok && ans[i] !== undefined) opts[ans[i]].classList.add("wrong");
      }
      if (ok) score++;
      e.classList.add("show"); e.innerHTML = (ans[i]===undefined?"<b>Not answered.</b> ":"") + "<b>Explanation:</b> " + (q.k ? esc(q.e) : q.e); });
    const pct = Math.round(100 * score / qs.length);
    $("#sub").style.display = "none";
    $("#res").innerHTML = `<div class="score">Your score: <b>${score} / ${qs.length}</b> (${pct}%) — ${pct>=80?"Excellent! 🎉":pct>=50?"Good, keep practising 👍":"Review the topics and try again 📖"}</div>
      <p><button class="btn" onclick="router()">Try again</button>${s.course?`<a class="btn alt" href="#/quizzes/${s.course.id}">All topics</a>${s.course.topics[s.ti+1]?`<a class="btn alt" href="#/quizzes/${s.course.id}/${s.ti+1}">Next topic ›</a>`:""}<a class="btn alt" href="#/topics/${s.course.id}">Review topic</a>`:`<a class="btn alt" href="#/topics">Review topics</a>`}</p>`;
    $("#tm") && ($("#tm").textContent = "Test finished");
    $("#res").scrollIntoView({behavior:"smooth"});
  };
  $("#sub").onclick = finish;
  if (seconds) { let t = seconds; const tick = () => { $("#tm").textContent = "⏱ " + Math.floor(t/60) + ":" + String(t%60).padStart(2,"0"); if (t-- <= 0) finish(); }; tick(); timerHandle = setInterval(tick, 1000); }
}

/* ---------- PRACTICE ---------- */
function practice(p) {
  if (p[0]) {
    const s = PRACTICE.find(x => x.id === p[0]); if (!s) return practice([]);
    app.innerHTML = `<div class="crumb"><a href="#/practice">Practice</a> › ${s.name}</div><div class="title-art">${courseArt(s.id)}<h1>${s.name} – Practice</h1></div><p>Try each problem on paper first, then reveal the answer.</p>
      ${s.items.map((it,i)=>`<div class="q"><p class="t">Q${i+1}. ${it.q}</p><details><summary>Show / hide answer</summary><p>${it.a}</p></details></div>`).join("")}
      ${QZ.some(x=>x.id===s.id)?`<a class="btn" href="#/quizzes/${s.id}">Take the ${s.name} quizzes</a>`:""}`;
    return;
  }
  app.innerHTML = `<h1>${navIco("practice")} Practice &amp; Self-Assessment</h1><p>Practice problems with hidden answers, plus timed mock tests.</p>
    ${semGrouped(PRACTICE, c=>"#/practice/"+c.id, c=>c.items.length+" problems")}
    <a class="btn" href="#/quizzes">Go to quizzes</a> <a class="btn alt" href="#/mocks">Go to mock tests ⏱</a>`;
}

/* ---------- ABOUT ---------- */
function about() {
  const a = SITE.about, mail = `mailto:${a.email}`;
  const feats = [
    ["📚","Resource Library","Course materials organised semester by semester, with Google Drive folders for every course."],
    ["📋","Curriculum","The full SUST Statistics course structure, year by year."],
    ["🧮","CGPA Calculator","Work out your semester result and CGPA in seconds."],
    ["🗓️","Class Routine","Semester-wise weekly class schedule with day, time, room and teacher."],
    ["🔍","Topic Explanations","Clear notes with graphs and animations, plus “বাংলায় বুঝি” explanations in Bangla."],
    ["❓","Previous Questions","Past exam papers from 1-1 to 4-2, semester-wise in Drive folders."],
    ["📝","Quiz","Short topic-wise quizzes to check what you have learned."],
    ["⏱️","Mock Tests","Semester-wise timed mock tests for exam practice."],
    ["✏️","Practice","Extra problems to practise and build confidence."],
    ["📱","Android App","Install StatSphere on your phone. The APK is available from the GitHub Releases page."]
  ];
  app.innerHTML = `<h1>About StatSphere</h1>
   <div class="panel"><p>StatSphere is a free academic learning platform made for the Statistics students of SUST. Notes, explanations, past questions, quizzes, mock tests and practice are all together in one place, so you can study smarter and spend less time searching.</p></div>
   <div class="panel"><h3>What you can find here</h3><ul class="about-list">${feats.map(f=>`<li><span class="ico">${f[0]}</span><div><b>${f[1]}</b><br><span class="muted">${f[2]}</span></div></li>`).join("")}</ul></div>
   <div class="panel about-card">${a.photo?`<figure><img src="${a.photo}" alt="Photo of ${a.name}" loading="lazy"></figure>`:""}<div class="who"><h3>👤 ${a.name}</h3><p>${a.dept}<br>${a.level}<br>${a.session}<br>${a.uni}<br>✉️ <a href="${mail}">${a.email}</a></p></div></div>
   <div class="panel app-dl"><div class="app-dl-ico">📱</div><div class="app-dl-txt"><h3>Get StatSphere mobile app</h3><p>Install StatSphere on your Android phone. Download the latest APK, open it and tap Install.</p></div><a class="btn" target="_blank" rel="noopener" href="https://github.com/N47MUL/Statsphere/releases/latest/download/StatSphere.apk">⬇ Download APK</a></div>`;
}
