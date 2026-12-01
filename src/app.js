/* ===================== Lernbrain – App ===================== */
const SUBJ = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const LS_KEY = "wissensranzen.v1"; // alter Schlüssel bleibt, damit gespeicherter Fortschritt erhalten bleibt
const ROUND = 8;
const MIX_ROUND = 10;
const RANKS = ["Wissensfunke", "Lichtblick", "Gedankenblitz", "Kopfnuss-Profi", "Wissensrakete", "Superhirn", "Universalgenie"];

/* ---------- Zustand ---------- */
const S = { xp: 0, streak: 0, lastDay: null, best: {}, grade: "alle", pUpd: 0, register: [], rUpd: 0 };
let view = { name: "home" };
let quiz = null;
let review = null;
const regUI = { filter: "alle", q: "", editing: null, confirmDel: null, err: "" };

/* ---------- Hilfen ---------- */
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k === "html") n.innerHTML = v;
    else if (k === "style") n.setAttribute("style", v);
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) { if (c == null || c === false) continue; n.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return n;
}
const svgNS = "http://www.w3.org/2000/svg";
function icon(name, size = 20) {
  const paths = {
    star: '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" stroke-width="1.6" stroke-linejoin="round"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.8.2 1.6 1 2.6 2 3C11 9 11.2 6 12 3z" fill="currentColor"/>',
    bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    bookmarkOn: '<path d="M6 3h12v18l-6-4.5L6 21z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    shuffle: '<path d="M3 7h3.5c4 0 5 10 9 10H21M3 17h3.5c1.6 0 2.7-1.6 3.6-3.6M14 10c.9-1.7 2-3 3.5-3H21M18 4l3 3-3 3M18 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    sheet: '<path d="M6 2h9l5 5v15H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12h8M9 16h8M9 8h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    bag: '<rect x="4" y="7" width="16" height="14" rx="3" fill="var(--c-mathe)"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" fill="none" stroke="var(--fg)" stroke-width="2"/><rect x="7" y="11" width="10" height="6" rx="1.5" fill="var(--marker)"/><path d="M4 12h3M17 12h3" stroke="var(--fg)" stroke-width="1.6"/>'
  };
  const s = document.createElementNS(svgNS, "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", size); s.setAttribute("height", size); s.setAttribute("aria-hidden", "true");
  s.innerHTML = paths[name] || "";
  return s;
}
function starsEl(n, size) {
  const w = el("span", { class: "stars", role: "img", "aria-label": `${n} von 3 Sternen` });
  for (let i = 0; i < 3; i++) { const s = icon("star", size || 20); s.classList.add(i < n ? "star-on" : "star-off"); w.append(s); }
  return w;
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const stripTags = (s) => { const d = document.createElement("div"); d.innerHTML = s; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function levelInfo(xp) {
  let lvl = 1, need = 150, rest = xp;
  while (rest >= need) { rest -= need; lvl++; need = 150 + 50 * (lvl - 1); }
  return { lvl, rest, need, rank: RANKS[Math.min(lvl - 1, RANKS.length - 1)] };
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}
const gradeOk = (t) => S.grade === "alle" || String(t.g) === S.grade;

/* ---------- Speichern: Gerät + (falls verfügbar) Konto ---------- */
function sanitize(d) {
  const o = {};
  if (typeof d.xp === "number" && d.xp >= 0) o.xp = d.xp;
  if (typeof d.streak === "number") o.streak = d.streak;
  if (typeof d.lastDay === "string" || d.lastDay === null) o.lastDay = d.lastDay;
  if (d.best && typeof d.best === "object") o.best = d.best;
  if (["alle", "5", "6"].includes(d.grade)) o.grade = d.grade;
  if (typeof d.pUpd === "number") o.pUpd = d.pUpd;
  if (Array.isArray(d.register)) o.register = d.register.filter((e) => e && typeof e.id === "string" && typeof e.title === "string");
  if (typeof d.rUpd === "number") o.rUpd = d.rUpd;
  return o;
}
function loadLocal() {
  try { const raw = localStorage.getItem(LS_KEY); if (raw) Object.assign(S, sanitize(JSON.parse(raw))); } catch (e) { /* kein Speicher verfügbar */ }
}
function saveLocal() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { /* ignorieren */ }
}
const cloud = { refs: null, state: "local", dirtyP: false, dirtyR: false, timer: null, busy: Promise.resolve() };
const progressDoc = () => ({ xp: S.xp, streak: S.streak, lastDay: S.lastDay, best: S.best, grade: S.grade, pUpd: S.pUpd });
function save(what) {
  const now = Date.now();
  if (what === "p" || what === "both") { S.pUpd = now; cloud.dirtyP = true; }
  if (what === "r" || what === "both") { S.rUpd = now; cloud.dirtyR = true; }
  saveLocal();
  if (cloud.refs) { clearTimeout(cloud.timer); cloud.timer = setTimeout(flushCloud, 700); }
}
function flushCloud() {
  if (!cloud.refs) return;
  const doP = cloud.dirtyP, doR = cloud.dirtyR;
  cloud.dirtyP = cloud.dirtyR = false;
  cloud.busy = cloud.busy.then(async () => {
    try {
      if (doP) await cloud.refs.p.set(JSON.parse(JSON.stringify(progressDoc())));
      if (doR) await cloud.refs.r.set(JSON.parse(JSON.stringify({ entries: S.register, rUpd: S.rUpd })));
      if (cloud.state !== "cloud") { cloud.state = "cloud"; updateSync(); }
    } catch (e) {
      console.warn("Speichern im Konto fehlgeschlagen", e);
      if (doP) cloud.dirtyP = true; if (doR) cloud.dirtyR = true;
      cloud.state = "error"; updateSync();
    }
  });
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
async function initCloud() {
  if (!window.claude || typeof window.claude.use !== "function") return;
  try {
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    const p = db.doc(`data/users/${id}/progress`), r = db.doc(`data/users/${id}/register`);
    const [ps, rs] = await withTimeout(Promise.all([p.get(), r.get()]), 10000);
    let pushP = true, pushR = true;
    if (ps.exists) {
      const d = sanitize(ps.data() || {});
      S.xp = Math.max(S.xp, d.xp || 0);
      const best = { ...(d.best || {}) };
      for (const [k, v] of Object.entries(S.best)) { if (!best[k] || (v.stars || 0) > (best[k].stars || 0)) best[k] = v; }
      S.best = best;
      if ((d.lastDay || "") > (S.lastDay || "")) { S.lastDay = d.lastDay; S.streak = d.streak || 0; }
      if ((d.pUpd || 0) >= (S.pUpd || 0) && d.grade) S.grade = d.grade;
      pushP = (S.pUpd || 0) > (d.pUpd || 0) || S.xp !== d.xp;
    }
    if (rs.exists) {
      const d = rs.data() || {};
      const remote = Array.isArray(d.entries) ? sanitize({ register: d.entries }).register : [];
      if ((d.rUpd || 0) >= (S.rUpd || 0)) { S.register = remote; S.rUpd = d.rUpd || 0; pushR = false; }
    }
    cloud.refs = { p, r };
    cloud.state = "cloud";
    saveLocal();
    cloud.dirtyP = pushP; cloud.dirtyR = pushR;
    if (pushP || pushR) flushCloud();
    render();
  } catch (e) {
    console.warn("Konto-Speicher nicht verfügbar", e);
  }
}
function updateSync() {
  const n = document.getElementById("sync");
  if (!n) return;
  n.textContent = cloud.state === "cloud" ? "Fortschritt und Register werden in deinem Konto gespeichert."
    : cloud.state === "error" ? "Speichern im Konto gerade nicht möglich – auf diesem Gerät ist alles gesichert."
    : "Fortschritt und Register werden auf diesem Gerät gespeichert.";
}

/* ---------- Register ---------- */
function regFind(ref) { return ref ? S.register.find((e) => e.ref === ref) : null; }
function regAdd(entry, silent) {
  if (entry.ref && regFind(entry.ref)) { if (!silent) toast("Steht schon in deinem Register"); return false; }
  const now = Date.now();
  S.register.unshift({ id: uid(), box: 0, created: now, upd: now, ref: null, tid: null, ...entry });
  save("r"); updateNav();
  if (!silent) toast("Im Register gespeichert");
  return true;
}
function regRemoveRef(ref) {
  S.register = S.register.filter((e) => e.ref !== ref);
  save("r"); updateNav(); toast("Aus dem Register entfernt");
}
function answerText(q) {
  if (q.o) return q.o[0];
  if (q.t === "in") return q.ans[0];
  if (q.t === "num") return fmt(q.num);
  if (q.t === "frac") return `${q.frac[0]}/${q.frac[1]}`;
  return "";
}
function quizEntry(q) {
  const t = TOPIC[q.tid];
  return { s: t.s, tid: t.id, src: "quiz", ref: "q:" + q.q, title: stripTags(q.q), text: `Antwort: ${answerText(q)}\n${stripTags(q.ex)}` };
}

/* ---------- Quiz-Logik ---------- */
function topicQuestions(t, n) {
  const stat = shuffle(t.qs);
  let out;
  if (!GEN[t.id]) out = stat.slice(0, n);
  else {
    const nStat = n < 3 ? (Math.random() < 0.25 ? Math.min(1, stat.length) : 0) : Math.min(stat.length, Math.max(2, Math.round(n * 0.35)));
    out = stat.slice(0, nStat);
    const seen = new Set(out.map((q) => q.q));
    let guard = 0;
    while (out.length < n && guard++ < 200) { const g = GEN[t.id](); if (!seen.has(g.q)) { seen.add(g.q); out.push(g); } }
  }
  return shuffle(out).map((q) => prepare({ ...q, tid: t.id }));
}
function prepare(q) {
  if (q.o) q.shown = shuffle(q.o);
  return q;
}
function startTopicQuiz(tid) {
  quiz = { ctx: { type: "topic", tid }, qs: topicQuestions(TOPIC[tid], ROUND), i: 0, res: [], answered: false, combo: 0, xp: 0, last: null };
  go({ name: "quiz" });
}
function startMix() {
  const pool = TOPICS.filter(gradeOk);
  const qs = [], seen = new Set();
  let guard = 0;
  while (qs.length < MIX_ROUND && guard++ < 300) {
    const q = topicQuestions(pick(pool), 1)[0];
    if (q && !seen.has(q.q)) { seen.add(q.q); qs.push(q); }
  }
  quiz = { ctx: { type: "mix" }, qs, i: 0, res: [], answered: false, combo: 0, xp: 0, last: null };
  go({ name: "quiz" });
}
function parseNums(s) {
  s = String(s).trim().replace(/\s+/g, "").replace(/[°€]|cm²|cm³|cm|mm|km|kg|ml/gi, "");
  if (!s) return [];
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
    // 1.500 kann Tausenderpunkt (1500) oder Dezimalpunkt (1,5) sein – beides zulassen
    const out = [Number(s.replace(/\./g, ""))];
    if (/^-?\d+\.\d+$/.test(s)) out.push(Number(s));
    return out;
  }
  if (!/^-?\d*\.?\d+$/.test(s)) return [];
  return [Number(s)];
}
const normText = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ").replace(/[.!]+$/, "");
function check(q, input) {
  if (q.o) return { ok: input === q.o[0] };
  if (q.t === "in") return { ok: q.ans.some((a) => normText(a) === normText(input)) };
  if (q.t === "num") { const vs = parseNums(input); if (!vs.length) return { ok: false, note: "Gib nur eine Zahl ein, zum Beispiel 42 oder 2,5." }; return { ok: vs.some((v) => Math.abs(v - q.num) < 1e-9) }; }
  if (q.t === "frac") {
    const m = String(input).replace(/\s+/g, "").match(/^(\d+)\/(\d+)$/);
    if (!m) return { ok: false, note: "Gib den Bruch mit Schrägstrich ein, zum Beispiel 3/4." };
    const a = +m[1], b = +m[2];
    if (a === q.frac[0] && b === q.frac[1]) return { ok: true };
    if (b && a * q.frac[1] === b * q.frac[0]) return { ok: false, note: "Der Wert stimmt, aber der Bruch ist noch nicht vollständig gekürzt." };
    return { ok: false };
  }
  return { ok: false };
}
function submitAnswer(input, srcEl) {
  if (!quiz || quiz.answered) return;
  const q = quiz.qs[quiz.i];
  if (!q.o && String(input).trim() === "") { if (srcEl) { srcEl.classList.remove("shake"); void srcEl.offsetWidth; srcEl.classList.add("shake"); srcEl.focus(); } return; }
  const r = check(q, input);
  quiz.answered = true;
  quiz.last = { input, ok: r.ok, note: r.note };
  quiz.res.push(r.ok);
  if (r.ok) {
    const gain = 10 + Math.min(quiz.combo, 5) * 2;
    quiz.combo++; quiz.xp += gain;
    if (srcEl) floatXP(srcEl, gain);
  } else quiz.combo = 0;
  render();
}
function nextQuestion() {
  if (!quiz || !quiz.answered) return;
  quiz.i++; quiz.answered = false; quiz.last = null;
  if (quiz.i >= quiz.qs.length) finishQuiz(); else render();
}
function finishQuiz() {
  const total = quiz.qs.length, ok = quiz.res.filter(Boolean).length, ratio = total ? ok / total : 0;
  const stars = ratio === 1 ? 3 : ratio >= 0.75 ? 2 : ratio >= 0.5 ? 1 : 0;
  const bonus = stars * 10;
  quiz.result = { total, ok, stars, bonus, newBest: false };
  S.xp += quiz.xp + bonus;
  if (quiz.ctx.type === "topic") {
    const prev = S.best[quiz.ctx.tid] || { stars: 0, score: 0 };
    if (stars > prev.stars || ok / total > prev.score) {
      quiz.result.newBest = stars > prev.stars;
      S.best[quiz.ctx.tid] = { stars: Math.max(stars, prev.stars), score: Math.max(ok / total, prev.score) };
    }
  }
  const d = today();
  if (S.lastDay !== d) { S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1; S.lastDay = d; }
  save("p");
  go({ name: "result" });
  if (stars >= 2) confetti();
}
function floatXP(anchor, n) {
  const r = anchor.getBoundingClientRect();
  const f = el("div", { class: "xpfloat", text: `+${n} XP`, style: `left:${Math.round(r.left + r.width / 2 - 30)}px; top:${Math.round(r.top - 10)}px` });
  document.body.append(f); setTimeout(() => f.remove(), 1000);
}

/* ---------- Navigation ---------- */
function go(v) {
  speechStop();
  view = v;
  confetti.stop = true;
  if (v.name !== "register") { regUI.editing = null; regUI.confirmDel = null; regUI.err = ""; }
  render();
  window.scrollTo(0, 0);
}
function updateNav() {
  document.querySelectorAll(".nav button").forEach((b) => {
    const target = b.dataset.go;
    const active = target === "register" ? ["register", "review"].includes(view.name) : target === "mix" ? view.name === "quiz" && quiz && quiz.ctx.type === "mix" : ["home", "subject", "topic"].includes(view.name) || (view.name === "quiz" && quiz && quiz.ctx.type === "topic") || view.name === "result";
    if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  const c = document.getElementById("regcount"); if (c) c.textContent = S.register.length;
  const li = levelInfo(S.xp);
  const lv = document.getElementById("lvlpill"); if (lv) lv.lastChild.textContent = ` Level ${li.lvl}`;
  const st = document.getElementById("streakpill"); if (st) { st.lastChild.textContent = ` ${activeStreak()}`; st.title = `${activeStreak()} Tage in Folge gelernt`; }
}
const activeStreak = () => (S.lastDay === today() || S.lastDay === yesterday()) ? S.streak : 0;

/* ---------- Ansichten ---------- */
const subjStyle = (sid) => `--c: var(--c-${sid})`;
function gradeSeg(onChange) {
  const seg = el("div", { class: "seg", role: "group", "aria-label": "Klassenstufe" });
  for (const [val, label] of [["alle", "Alle"], ["5", "Klasse 5"], ["6", "Klasse 6"]]) {
    seg.append(el("button", { "aria-pressed": S.grade === val ? "true" : "false", onclick: () => { S.grade = val; save("p"); onChange(); } }, label));
  }
  return seg;
}
function viewHome() {
  const li = levelInfo(S.xp);
  const hello = el("section", { class: "hello" },
    el("div", null,
      el("div", { class: "eyebrow", text: "Gymnasium · Klasse 5 und 6" }),
      el("h1", { text: "Was lernst du heute?" })),
    el("div", { class: "levelbox", "aria-label": "Dein Fortschritt" },
      el("div", { class: "row" }, el("span", null, `Level ${li.lvl} · ${li.rank}`), el("span", { class: "muted" }, `${S.xp} XP`)),
      el("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": li.need, "aria-valuenow": li.rest }, el("i", { style: `width:${Math.round(li.rest / li.need * 100)}%` })),
      el("div", { class: "muted", style: "font-size:.85rem;margin-top:6px" }, `Noch ${li.need - li.rest} XP bis Level ${li.lvl + 1} · ${activeStreak()} ${activeStreak() === 1 ? "Tag" : "Tage"} in Folge`)));
  const folders = el("div", { class: "folders" });
  for (const s of SUBJECTS) {
    const ts = TOPICS.filter((t) => t.s === s.id && gradeOk(t));
    const got = ts.reduce((n, t) => n + ((S.best[t.id] && S.best[t.id].stars) || 0), 0), max = ts.length * 3;
    folders.append(el("button", { class: "folder", style: subjStyle(s.id), onclick: () => go({ name: "subject", sid: s.id }) },
      el("span", { class: "abbr", "aria-hidden": "true", text: s.short }),
      el("h3", { text: s.name }),
      el("span", { class: "meta", text: `${ts.length} Themen · ${got} von ${max} Sternen` }),
      el("div", { class: "bar" }, el("i", { style: `width:${max ? Math.round(got / max * 100) : 0}%` }))));
  }
  const due = S.register.length;
  const quick = el("div", { class: "quick" },
    el("button", { class: "cta", onclick: startMix },
      el("span", { class: "ico" }, icon("shuffle", 24)),
      el("span", null, el("strong", { text: "Tagesmix" }), el("span", { text: `${MIX_ROUND} gemischte Fragen aus allen Fächern` }))),
    el("button", { class: "cta", onclick: () => go({ name: "register" }) },
      el("span", { class: "ico" }, icon("bookmark", 24)),
      el("span", null, el("strong", { text: "Mein Register" }), el("span", { text: due ? `${due} ${due === 1 ? "Eintrag" : "Einträge"} gespeichert` : "Hier sammelst du, was du gelernt hast" }))),
    due ? el("button", { class: "cta", onclick: () => startReview() },
      el("span", { class: "ico" }, icon("cards", 24)),
      el("span", null, el("strong", { text: "Wiederholen" }), el("span", { text: "Deine Register-Einträge als Karteikarten" }))) : null);
  return el("div", { class: "view" }, hello,
    el("div", { class: "toolbar" }, el("h2", { text: "Deine Fächer" }), gradeSeg(render)),
    folders, quick);
}
function viewSubject() {
  const s = SUBJ[view.sid];
  const ts = TOPICS.filter((t) => t.s === s.id && gradeOk(t));
  const list = el("div", { class: "topics" });
  ts.forEach((t, i) => {
    const best = S.best[t.id];
    list.append(el("button", { class: "topic", style: subjStyle(s.id), onclick: () => { topicUI.tab = "theorie"; go({ name: "topic", tid: t.id }); } },
      el("span", { class: "num", text: String(i + 1).padStart(2, "0") }),
      el("span", { style: "display:grid;gap:4px;min-width:0" },
        el("h3", { text: t.title }),
        el("span", { style: "display:flex;gap:8px;align-items:center;flex-wrap:wrap" }, el("span", { class: "grade", text: `Klasse ${t.g}` }), el("span", { class: "muted", style: "font-size:.88rem", text: `${t.learn.length} Merksätze · ${GEN[t.id] ? "unendlich viele Aufgaben" : t.qs.length + " Fragen"}` }))),
      starsEl(best ? best.stars : 0)));
  });
  if (!ts.length) list.append(el("p", { class: "muted", text: "Für diese Klassenstufe gibt es hier noch keine Themen." }));
  return el("div", { class: "view", style: subjStyle(s.id) },
    el("div", { class: "subhead" }, el("button", { class: "back", onclick: () => go({ name: "home" }) }, "← Fächer"), el("span", { class: "swatch" }), el("h1", { text: s.name })),
    el("div", { class: "toolbar" }, el("p", { class: "muted", style: "margin:0", text: "Wähle ein Thema: erst Merkwissen lesen, dann im Quiz Sterne sammeln." }), gradeSeg(render)),
    list);
}
function viewQuiz() {
  const q = quiz.qs[quiz.i], t = TOPIC[q.tid];
  const dots = el("div", { class: "dots", "aria-label": `Frage ${quiz.i + 1} von ${quiz.qs.length}` });
  quiz.qs.forEach((_, i) => dots.append(el("i", { class: i < quiz.res.length ? (quiz.res[i] ? "ok" : "bad") : i === quiz.i ? "now" : "" })));
  const card = el("section", { class: "qcard", style: subjStyle(t.s), "aria-live": "polite" },
    el("div", { class: "eyebrow", text: `${SUBJ[t.s].name} · ${t.title} · Frage ${quiz.i + 1}/${quiz.qs.length}` }),
    el("div", { class: "q", text: q.q }));
  if (q.o) {
    const opts = el("div", { class: "opts" });
    q.shown.forEach((o, i) => {
      let cls = "opt";
      if (quiz.answered) { if (o === q.o[0]) cls += " ok"; else if (o === quiz.last.input) cls += " bad"; }
      const b = el("button", { class: cls, disabled: quiz.answered, "data-opt": i, onclick: (e) => submitAnswer(o, e.currentTarget) }, el("kbd", { text: String(i + 1) }), el("span", { text: o }));
      opts.append(b);
    });
    card.append(opts);
  } else {
    const inp = el("input", { id: "answer", type: "text", inputmode: q.t === "num" ? "decimal" : "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: q.t === "frac" ? "z. B. 3/4" : q.t === "num" ? "Zahl eingeben" : "Antwort eingeben", "aria-label": "Deine Antwort" });
    if (quiz.answered) { inp.value = quiz.last.input; inp.disabled = true; inp.classList.add(quiz.last.ok ? "ok" : "bad"); }
    const form = el("form", { class: "answer", onsubmit: (e) => { e.preventDefault(); submitAnswer(inp.value, inp); } }, inp, el("button", { class: "btn", type: "submit", disabled: quiz.answered }, "Prüfen"));
    card.append(form);
    if (!quiz.answered) card.append(el("div", { class: "hint", text: q.t === "num" ? "Dezimalzahlen mit Komma, z. B. 2,5. Einheiten musst du nicht eingeben." : q.t === "frac" ? "Brüche mit Schrägstrich eingeben." : "Groß- und Kleinschreibung ist egal." }));
  }
  if (quiz.answered) {
    const L = quiz.last, entry = quizEntry(q), saved = !!regFind(entry.ref);
    const fb = el("div", { class: "feedback " + (L.ok ? "ok" : "bad") },
      el("div", { class: "head", text: L.ok ? pick(["Richtig!", "Super!", "Genau!", "Stark!"]) : "Nicht ganz." }),
      !L.ok ? el("p", null, "Richtige Antwort: ", el("strong", { text: answerText(q) })) : null,
      L.note ? el("p", { text: L.note }) : null,
      el("p", { text: stripTags(q.ex) }),
      el("div", { class: "btnrow" },
        el("button", { class: "btn", id: "nextbtn", onclick: nextQuestion }, quiz.i + 1 < quiz.qs.length ? "Weiter →" : "Ergebnis ansehen →"),
        el("button", { class: "savebtn", "aria-pressed": saved ? "true" : "false", onclick: () => { if (regFind(entry.ref)) regRemoveRef(entry.ref); else regAdd(entry); render(); } }, icon(saved ? "bookmarkOn" : "bookmark", 16), saved ? "Im Register" : "Merken")));
    card.append(fb);
  }
  return el("div", { class: "quiz" },
    el("div", { class: "qtop" },
      el("button", { class: "x", "aria-label": "Quiz beenden", title: "Quiz beenden", onclick: () => go(quiz.ctx.type === "topic" ? { name: "topic", tid: quiz.ctx.tid } : { name: "home" }) }, icon("close", 18)),
      dots,
      el("span", { class: "combo", "aria-label": "Serie richtiger Antworten", text: quiz.combo >= 2 ? `${quiz.combo}× Serie` : "" })),
    card,
    el("div", { class: "hint", style: "text-align:center", text: q.o ? "Tipp: Mit den Tasten 1–4 antworten, Enter für weiter." : "Tipp: Enter zum Prüfen und für weiter." }));
}
function viewResult() {
  const r = quiz.result;
  const big = el("div", { class: "bigstars" });
  for (let i = 0; i < 3; i++) { const s = icon("star", 64); s.classList.add(i < r.stars ? "star-on" : "star-off"); if (i < r.stars) { s.classList.add("pop"); s.style.animationDelay = `${0.15 + i * 0.2}s`; } big.append(s); }
  const msg = r.stars === 3 ? "Perfekt! Alles richtig." : r.stars === 2 ? "Sehr gut gemacht!" : r.stars === 1 ? "Gut! Mit etwas Übung schaffst du mehr Sterne." : "Weiter üben – lies dir das Merkwissen noch einmal durch.";
  const wrong = quiz.qs.filter((_, i) => !quiz.res[i]);
  const wrongUnsaved = wrong.filter((q) => !regFind(quizEntry(q).ref));
  const back = quiz.ctx.type === "topic" ? { name: "topic", tid: quiz.ctx.tid } : { name: "home" };
  return el("div", { class: "view" }, el("section", { class: "result" },
    el("div", { class: "eyebrow", text: quiz.ctx.type === "topic" ? `${SUBJ[TOPIC[quiz.ctx.tid].s].name} · ${TOPIC[quiz.ctx.tid].title}` : "Tagesmix" }),
    big,
    el("div", { class: "score", text: `${r.ok} / ${r.total}` }),
    el("h1", { text: msg }),
    el("p", { class: "muted", style: "margin:0" }, `+${quiz.xp + r.bonus} XP (davon ${r.bonus} Sterne-Bonus)${r.newBest ? " · neuer Rekord!" : ""}`),
    wrong.length ? el("button", { class: "savebtn", disabled: !wrongUnsaved.length, "aria-pressed": wrongUnsaved.length ? "false" : "true", onclick: () => { wrongUnsaved.forEach((q) => regAdd(quizEntry(q), true)); toast(`${wrongUnsaved.length} ${wrongUnsaved.length === 1 ? "Frage" : "Fragen"} im Register gespeichert`); render(); } },
      icon(wrongUnsaved.length ? "bookmark" : "bookmarkOn", 16), wrongUnsaved.length ? `Falsche Antworten ins Register (${wrongUnsaved.length})` : "Falsche Antworten sind im Register") : null,
    el("div", { class: "btnrow", style: "justify-content:center" },
      el("button", { class: "btn", id: "againbtn", onclick: () => quiz.ctx.type === "topic" ? startTopicQuiz(quiz.ctx.tid) : startMix() }, "Nochmal spielen"),
      el("button", { class: "btn ghost", onclick: () => go(back) }, quiz.ctx.type === "topic" ? "Zum Thema" : "Zur Übersicht"))));
}

/* ---------- Register-Ansicht ---------- */
function filteredRegister() {
  const q = regUI.q.trim().toLowerCase();
  return S.register.filter((e) => (regUI.filter === "alle" || e.s === regUI.filter) && (!q || (e.title + " " + e.text).toLowerCase().includes(q)));
}
function entryForm(entry) {
  const sel = el("select", { id: "f-subj" }, SUBJECTS.map((s) => el("option", { value: s.id, selected: (entry ? entry.s : (regUI.filter !== "alle" ? regUI.filter : "deutsch")) === s.id }, s.name)));
  const title = el("input", { id: "f-title", type: "text", maxlength: "140", placeholder: "z. B. Satzglieder erfragen" });
  const text = el("textarea", { id: "f-text", maxlength: "2000", placeholder: "Was willst du dir merken?" });
  if (entry) { title.value = entry.title; text.value = entry.text; }
  return el("form", { class: "form", onsubmit: (e) => {
      e.preventDefault();
      const tv = title.value.trim(), xv = text.value.trim();
      if (!tv) { regUI.err = "Bitte gib eine Überschrift ein."; renderRegList(); return; }
      if (entry) { Object.assign(entry, { s: sel.value, title: tv, text: xv, upd: Date.now() }); save("r"); toast("Eintrag gespeichert"); }
      else regAdd({ s: sel.value, src: "eigene", title: tv, text: xv });
      regUI.editing = null; regUI.err = ""; renderRegister();
    } },
    el("h3", { text: entry ? "Eintrag bearbeiten" : "Neuer Eintrag" }),
    el("div", { class: "grid2" }, el("label", null, "Fach", sel), el("label", null, "Überschrift", title)),
    el("label", null, "Was du dir merken willst", text),
    regUI.err ? el("div", { class: "err", role: "alert", text: regUI.err }) : null,
    el("div", { class: "btnrow" }, el("button", { class: "btn", type: "submit" }, "Speichern"), el("button", { class: "btn ghost", type: "button", onclick: () => { regUI.editing = null; regUI.err = ""; renderRegister(); } }, "Abbrechen")));
}
function entryCard(e) {
  if (regUI.editing === e.id) return entryForm(e);
  const s = SUBJ[e.s] || SUBJ.deutsch;
  const src = { quiz: "aus dem Quiz", lernkarte: "aus dem Merkwissen", eigene: "eigene Notiz" }[e.src] || "";
  const boxes = el("span", { class: "boxdots", title: `${e.box || 0} von 3 Mal gewusst`, "aria-label": `${e.box || 0} von 3 Mal gewusst` }, [0, 1, 2].map((i) => el("i", { class: i < (e.box || 0) ? "on" : "" })));
  const acts = regUI.confirmDel === e.id
    ? el("span", { class: "confirm" }, "Löschen?", el("button", { class: "iconbtn danger", onclick: () => { S.register = S.register.filter((x) => x.id !== e.id); regUI.confirmDel = null; save("r"); updateNav(); toast("Eintrag gelöscht"); renderRegister(); } }, "Ja"), el("button", { class: "iconbtn", onclick: () => { regUI.confirmDel = null; renderRegList(); } }, "Nein"))
    : el("span", { class: "acts" },
      el("button", { class: "iconbtn", "aria-label": `Bearbeiten: ${e.title}`, onclick: () => { regUI.editing = e.id; regUI.confirmDel = null; regUI.err = ""; renderRegList(); } }, "Bearbeiten"),
      el("button", { class: "iconbtn danger", "aria-label": `Löschen: ${e.title}`, onclick: () => { regUI.confirmDel = e.id; renderRegList(); } }, "Löschen"));
  return el("article", { class: "icard", style: subjStyle(s.id) },
    el("div", { class: "tag" }, el("span", { text: s.name }), e.tid && TOPIC[e.tid] ? el("span", { class: "muted", style: "text-transform:none;letter-spacing:0;font-weight:400", text: "· " + TOPIC[e.tid].title }) : null),
    el("h3", { text: e.title }),
    e.text ? el("p", { text: e.text }) : null,
    el("div", { class: "foot" }, el("span", null, boxes, " ", src), acts));
}
function renderRegList() {
  const box = document.getElementById("reglist");
  if (!box) return;
  box.replaceChildren();
  if (regUI.editing === "new") box.append(entryForm(null));
  const list = filteredRegister();
  if (!S.register.length && regUI.editing !== "new") {
    box.append(el("div", { class: "empty" },
      el("h3", { text: "Dein Register ist noch leer" }),
      el("p", { class: "muted", style: "margin:0;max-width:46ch", text: "Tippe bei Merkwissen auf „Ins Register“ oder im Quiz auf „Merken“. Eigene Notizen legst du mit „Neuer Eintrag“ an." }),
      el("button", { class: "btn", onclick: () => go({ name: "home" }) }, "Zu den Fächern")));
    return;
  }
  if (!list.length && S.register.length) { box.append(el("p", { class: "muted", text: "Keine Einträge passen zu deiner Suche." })); return; }
  const grid = el("div", { class: "cards" });
  list.forEach((e) => grid.append(entryCard(e)));
  box.append(grid);
  const f = box.querySelector("#f-title"); if (f && !f.value) f.focus();
}
function renderRegister() {
  if (view.name !== "register") return;
  const chips = el("div", { class: "chips", role: "group", "aria-label": "Nach Fach filtern" });
  const mk = (id, label) => {
    const n = id === "alle" ? S.register.length : S.register.filter((e) => e.s === id).length;
    return el("button", { class: "chip", style: id === "alle" ? null : subjStyle(id), "aria-pressed": regUI.filter === id ? "true" : "false", onclick: () => { regUI.filter = id; renderRegister(); } }, id === "alle" ? null : el("i"), `${label} (${n})`);
  };
  chips.append(mk("alle", "Alle"), ...SUBJECTS.map((s) => mk(s.id, s.name)));
  const search = el("input", { id: "regsearch", class: "search", type: "search", placeholder: "Im Register suchen …", "aria-label": "Im Register suchen", oninput: (e) => { regUI.q = e.target.value; renderRegList(); } });
  search.value = regUI.q;
  const n = filteredRegister().length;
  const v = el("div", { class: "view" },
    el("div", { class: "toolbar" },
      el("div", null, el("div", { class: "eyebrow", text: "Dein Merkheft" }), el("h1", { text: "Mein Register" })),
      el("div", { class: "btnrow" },
        el("button", { class: "btn", onclick: () => { regUI.editing = "new"; regUI.err = ""; renderRegList(); } }, "+ Neuer Eintrag"),
        el("button", { class: "btn ghost", disabled: !n, onclick: () => startReview() }, icon("cards", 18), "Wiederholen"),
        el("button", { class: "btn ghost", disabled: !n, onclick: copyRegister }, "Kopieren"))),
    S.register.length ? el("div", { class: "reg-tools" }, search, chips) : null,
    el("div", { id: "reglist" }));
  document.getElementById("app").replaceChildren(v);
  renderRegList();
}
function copyRegister() {
  const txt = filteredRegister().map((e) => `[${(SUBJ[e.s] || {}).name}] ${e.title}\n${e.text}`).join("\n\n");
  const fallback = () => {
    const ta = el("textarea", { style: "position:fixed;left:-9999px;top:0" }); ta.value = txt; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); toast(ok ? "Register in die Zwischenablage kopiert" : "Kopieren wird hier nicht unterstützt");
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast("Register in die Zwischenablage kopiert"), fallback);
    else fallback();
  } catch (e) { fallback(); }
}

/* ---------- Wiederholen (Karteikarten) ---------- */
function startReview() {
  const src = view.name === "register" ? filteredRegister() : S.register;
  if (!src.length) { toast("Dein Register ist noch leer"); return; }
  const ordered = shuffle(src).sort((a, b) => (a.box || 0) - (b.box || 0)).slice(0, 15);
  review = { ids: ordered.map((e) => e.id), i: 0, flipped: false, known: 0 };
  go({ name: "review" });
}
function reviewAnswer(knew) {
  const e = S.register.find((x) => x.id === review.ids[review.i]);
  if (e) { e.box = knew ? Math.min((e.box || 0) + 1, 3) : 0; e.upd = Date.now(); }
  if (knew) { review.known++; S.xp += 3; save("both"); } else save("r");
  review.i++; review.flipped = false; render();
}
function viewReview() {
  // Einträge, die währenddessen gelöscht wurden, überspringen
  while (review.i < review.ids.length && !S.register.find((x) => x.id === review.ids[review.i])) review.i++;
  if (review.i >= review.ids.length) {
    return el("div", { class: "view" }, el("section", { class: "result" },
      el("div", { class: "eyebrow", text: "Wiederholung beendet" }),
      el("div", { class: "score", text: `${review.known} / ${review.ids.length}` }),
      el("h1", { text: review.known === review.ids.length ? "Alles gewusst!" : "Gut geübt!" }),
      el("p", { class: "muted", style: "margin:0", text: `+${review.known * 3} XP. Karten, die du noch nicht wusstest, kommen beim nächsten Mal zuerst dran.` }),
      el("div", { class: "btnrow", style: "justify-content:center" }, el("button", { class: "btn", onclick: startReview }, "Nochmal"), el("button", { class: "btn ghost", onclick: () => go({ name: "register" }) }, "Zum Register"))));
  }
  const e = S.register.find((x) => x.id === review.ids[review.i]);
  const s = SUBJ[e.s] || SUBJ.deutsch;
  const flip = el("button", { class: "flip" + (review.flipped ? " on" : ""), id: "flipcard", "aria-label": review.flipped ? "Karte umdrehen (Vorderseite)" : "Karte umdrehen (Rückseite)", onclick: () => { review.flipped = !review.flipped; render(); } },
    el("div", { class: "inner" },
      el("div", { class: "face", style: subjStyle(s.id), "aria-hidden": review.flipped ? "true" : "false" }, el("div", { class: "eyebrow", text: s.name }), el("h2", { text: e.title }), el("span", { class: "hint", text: "Überlege kurz – dann tippen zum Umdrehen." })),
      el("div", { class: "face back", style: subjStyle(s.id), "aria-hidden": review.flipped ? "false" : "true" }, el("div", { class: "eyebrow", text: e.title }), el("p", { text: e.text || "(kein Text)" }))));
  return el("div", { class: "flipwrap" },
    el("div", { class: "qtop" }, el("button", { class: "x", "aria-label": "Wiederholen beenden", onclick: () => go({ name: "register" }) }, icon("close", 18)),
      el("div", { class: "dots" }, review.ids.map((_, i) => el("i", { class: i < review.i ? "ok" : i === review.i ? "now" : "" }))),
      el("span", { class: "combo", style: "color:var(--muted)", text: `${review.i + 1}/${review.ids.length}` })),
    flip,
    review.flipped
      ? el("div", { class: "btnrow", style: "justify-content:center" }, el("button", { class: "btn ghost", id: "rv-no", onclick: () => reviewAnswer(false) }, "Noch üben"), el("button", { class: "btn", id: "rv-yes", onclick: () => reviewAnswer(true) }, "Wusste ich!"))
      : el("div", { class: "hint", style: "text-align:center", text: "Leertaste oder Tippen dreht die Karte um." }));
}

/* ---------- Render ---------- */
function render() {
  const app = document.getElementById("app");
  if (view.name === "quiz" && !quiz) view = { name: "home" };
  if (view.name === "result" && !(quiz && quiz.result)) view = { name: "home" };
  if (view.name === "review" && !review) view = { name: "register" };
  if (view.name === "subject" && !SUBJ[view.sid]) view = { name: "home" };
  if (view.name === "topic" && !TOPIC[view.tid]) view = { name: "home" };
  if (view.name === "sheet" && !sheet) view = { name: "home" };
  updateNav();
  if (view.name === "register") { renderRegister(); return; }
  const v = { home: viewHome, subject: viewSubject, topic: viewTopic, quiz: viewQuiz, result: viewResult, review: viewReview, sheet: viewSheet }[view.name] || viewHome;
  app.replaceChildren(v());
  if (view.name === "quiz") {
    const a = document.getElementById("answer");
    if (a && !a.disabled) a.focus({ preventScroll: true });
    const nb = document.getElementById("nextbtn");
    if (nb) nb.focus({ preventScroll: true });
  }
  updateSync();
}

/* ---------- Tastatur ---------- */
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = (e.target.tagName || "").toLowerCase();
  if (view.name === "quiz" && quiz) {
    const q = quiz.qs[quiz.i];
    if (!quiz.answered && q.o && /^[1-4]$/.test(e.key) && tag !== "input" && tag !== "textarea") {
      const i = Number(e.key) - 1;
      if (i < q.shown.length) { e.preventDefault(); submitAnswer(q.shown[i], document.querySelector(`[data-opt="${i}"]`)); }
    } else if (quiz.answered && e.key === "Enter" && tag !== "button") { e.preventDefault(); nextQuestion(); }
  } else if (view.name === "review" && review && (e.key === " " || e.key === "Enter") && tag !== "button" && tag !== "input" && tag !== "textarea") {
    e.preventDefault(); review.flipped = !review.flipped; render();
  }
});

/* ---------- Konfetti ---------- */
function confetti() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.getElementById("confetti"), ctx = c.getContext("2d");
  const W = c.width = innerWidth, H = c.height = innerHeight;
  const css = getComputedStyle(document.documentElement);
  const cols = ["--c-deutsch", "--c-mathe", "--c-bio", "--c-geschichte", "--c-geo", "--marker"].map((v) => css.getPropertyValue(v).trim() || "#888");
  const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: pick(cols) }));
  const t0 = performance.now();
  confetti.stop = false;
  (function frame(t) {
    ctx.clearRect(0, 0, W, H);
    if (confetti.stop) return;
    for (const p of ps) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
    if (t - t0 < 2600) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
  })(t0);
}

/* ---------- Start ---------- */
document.querySelectorAll(".nav button").forEach((b) => b.addEventListener("click", () => {
  const g = b.dataset.go;
  if (g === "mix") startMix(); else go({ name: g });
}));
document.querySelector(".brand").addEventListener("click", () => go({ name: "home" }));
document.querySelector(".brand").prepend(icon("bag", 30));
document.getElementById("lvlpill").prepend(icon("star", 16));
document.getElementById("streakpill").prepend(icon("flame", 16));
document.getElementById("lvlpill").querySelector("svg").classList.add("star-on");
document.getElementById("streakpill").style.color = "var(--c-geschichte)";
loadLocal();
render();
initCloud();
initSpeech();
initDownloads();
