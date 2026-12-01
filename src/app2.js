/* ===================== Erweiterungen: Theorie, Vorlesen, Mitmachen, Arbeitsblatt ===================== */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const topicUI = { tab: "theorie" };
function awardXP(n) { S.xp += n; save("p"); updateNav(); }

/* ---------- Vorlesen ---------- */
const speech = { mode: null, t: null, state: "idle", current: null, rate: 1, gen: 0, voice: null };
function initSpeech() {
  if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
    speech.mode = "web";
    const pickVoice = () => { try { const vs = speechSynthesis.getVoices(); speech.voice = vs.find((v) => /^de(-|_|$)/i.test(v.lang)) || null; } catch (e) { /* egal */ } };
    pickVoice();
    try { speechSynthesis.addEventListener("voiceschanged", pickVoice); } catch (e) { /* ältere Browser */ }
  }
  refreshSpeechUI();
  if (window.claude && typeof window.claude.use === "function") {
    window.claude.use("tts").then((t) => {
      if (!t) return;
      speech.t = t; speech.mode = "claude";
      t.onState((e) => {
        speech.state = e.state === "starting" ? "speaking" : e.state;
        if (e.state === "idle") speech.current = null;
        refreshSpeechUI();
      });
      t.onLine((e) => { speech.current = e.id || null; refreshSpeechUI(); });
      refreshSpeechUI();
    }).catch(() => {});
  }
}
function speakLines(lines) {
  if (!lines.length) return;
  if (speech.mode === "claude") {
    speech.state = "speaking"; speech.current = lines[0].id; refreshSpeechUI();
    speech.t.speak(lines.map((l) => ({ text: l.text.slice(0, 1990), id: l.id, language: "de" })), { language: "de", rate: speech.rate }).catch((e) => {
      const code = e && e.code;
      if (code === "stopped") return;
      speech.state = "idle"; speech.current = null; refreshSpeechUI();
      if (code === "not_granted") toast("Vorlesen ist für diese Seite ausgeschaltet.");
      else if (code === "rate_limited") toast("Gerade wird zu viel vorgelesen. Versuche es gleich noch einmal.");
      else if ("speechSynthesis" in window) { speech.mode = "web"; speakLines(lines); }
      else toast("Vorlesen ist gerade nicht möglich.");
    });
    return;
  }
  if (speech.mode !== "web") return;
  const gen = ++speech.gen;
  try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.text);
    u.lang = "de-DE"; u.rate = speech.rate; if (speech.voice) u.voice = speech.voice;
    u.onstart = () => { if (gen !== speech.gen) return; speech.current = l.id; if (speech.state !== "paused") speech.state = "speaking"; refreshSpeechUI(); };
    u.onend = () => { if (gen !== speech.gen) return; if (i === lines.length - 1) { speech.state = "idle"; speech.current = null; refreshSpeechUI(); } };
    u.onerror = () => { if (gen !== speech.gen) return; speech.state = "idle"; speech.current = null; refreshSpeechUI(); };
    speechSynthesis.speak(u);
  });
  speech.state = "speaking"; speech.current = lines[0].id; refreshSpeechUI();
}
function speechPause() {
  if (speech.mode === "claude") speech.t.pause().catch(() => {});
  else if (speech.mode === "web") { try { speechSynthesis.pause(); } catch (e) { /* egal */ } speech.state = "paused"; refreshSpeechUI(); }
}
function speechResume() {
  if (speech.mode === "claude") speech.t.resume().catch(() => {});
  else if (speech.mode === "web") { try { speechSynthesis.resume(); } catch (e) { /* egal */ } speech.state = "speaking"; refreshSpeechUI(); }
}
function speechStop() {
  if (speech.state === "idle") return;
  if (speech.mode === "claude") speech.t.stop().catch(() => {});
  else if (speech.mode === "web") { speech.gen++; try { speechSynthesis.cancel(); } catch (e) { /* egal */ } }
  speech.state = "idle"; speech.current = null; refreshSpeechUI();
}
function theoryLines(t, from) {
  return t.theory.slice(from || 0).map((s, i) => ({ id: `sec${(from || 0) + i}`, text: `${s.h}. ${stripTags(s.p)}` }));
}
function speechBar(t) {
  if (!speech.mode) return el("p", { class: "muted", id: "speechbar", text: "Vorlesen wird in diesem Browser leider nicht unterstützt. Du kannst den Text aber hier lesen." });
  const bar = el("div", { class: "speechbar", id: "speechbar", role: "group", "aria-label": "Vorlesen" });
  if (speech.state === "idle") bar.append(el("button", { class: "btn", id: "sp-play", onclick: () => speakLines(theoryLines(t)) }, icon("play", 18), "Alles vorlesen"));
  else {
    if (speech.state === "paused") bar.append(el("button", { class: "btn", id: "sp-resume", onclick: speechResume }, icon("play", 18), "Weiter"));
    else bar.append(el("button", { class: "btn", id: "sp-pause", onclick: speechPause }, icon("pause", 18), "Pause"));
    bar.append(el("button", { class: "btn ghost", id: "sp-stop", onclick: speechStop }, icon("stop", 18), "Stopp"));
  }
  const sel = el("select", { id: "sp-rate", "aria-label": "Tempo", onchange: (e) => { speech.rate = Number(e.target.value); if (speech.mode === "claude" && speech.t.setRate) speech.t.setRate(speech.rate).catch(() => {}); } },
    [[0.8, "Langsam"], [1, "Normal"], [1.2, "Schnell"]].map(([v, l]) => el("option", { value: v, selected: speech.rate === v }, l)));
  bar.append(el("label", { class: "rate" }, "Tempo ", sel));
  bar.append(el("span", { class: "muted sp-state", "aria-live": "polite", text: speech.state === "speaking" ? "Liest vor …" : speech.state === "paused" ? "Pausiert" : "" }));
  return bar;
}
function refreshSpeechUI() {
  const old = document.getElementById("speechbar");
  if (old && view.name === "topic") old.replaceWith(speechBar(TOPIC[view.tid]));
  document.querySelectorAll("[data-sec]").forEach((n) => n.classList.toggle("speaking", speech.state !== "idle" && n.dataset.sec === speech.current));
}

/* ---------- Thema mit Tabs ---------- */
const TABS = [["theorie", "Theorie"], ["merken", "Merkwissen"], ["beispiele", "Beispiele"], ["mitmachen", "Mitmachen"]];
function viewTopic() {
  const t = TOPIC[view.tid], s = SUBJ[t.s];
  const best = S.best[t.id];
  const tabs = el("div", { class: "tabs", role: "tablist", "aria-label": "Bereiche" },
    TABS.map(([id, label]) => el("button", { role: "tab", id: `tab-${id}`, "aria-selected": topicUI.tab === id ? "true" : "false", onclick: () => { if (topicUI.tab !== id) { if (topicUI.tab === "theorie") speechStop(); topicUI.tab = id; render(); } } }, label)));
  const panel = el("div", { role: "tabpanel", "aria-labelledby": `tab-${topicUI.tab}`, class: "panel" },
    topicUI.tab === "theorie" ? panelTheory(t) : topicUI.tab === "merken" ? panelLearn(t) : topicUI.tab === "beispiele" ? panelExamples(t) : panelInteractive(t));
  return el("div", { class: "view", style: subjStyle(t.s) },
    el("div", { class: "subhead" }, el("button", { class: "back", onclick: () => go({ name: "subject", sid: t.s }) }, `← ${s.name}`), el("span", { class: "swatch" }),
      el("div", null, el("div", { class: "eyebrow", text: `${s.name} · Klasse ${t.g}` }), el("h1", { text: t.title }))),
    el("div", { class: "toolbar" },
      el("div", { style: "display:flex;gap:10px;align-items:center" }, starsEl(best ? best.stars : 0, 24), el("span", { class: "muted", text: best ? `Bestes Ergebnis: ${Math.round(best.score * 100)} %` : "Noch nicht geübt" })),
      el("div", { class: "btnrow" },
        el("button", { class: "btn ghost", id: "sheetbtn", onclick: () => openSheet(t.id) }, icon("sheet", 18), "Arbeitsblatt"),
        el("button", { class: "btn", onclick: () => startTopicQuiz(t.id) }, "Quiz starten →"))),
    tabs, panel);
}
function panelTheory(t) {
  const secs = el("div", { class: "theory" });
  t.theory.forEach((sec, i) => {
    secs.append(el("section", { class: "tsec", "data-sec": `sec${i}` },
      el("div", { class: "tsec-head" }, el("h3", { text: sec.h }),
        speech.mode ? el("button", { class: "iconbtn", "aria-label": `Abschnitt vorlesen: ${sec.h}`, title: "Ab hier vorlesen", onclick: () => speakLines(theoryLines(t, i)) }, icon("speaker", 16), "ab hier") : null),
      el("p", { text: sec.p })));
  });
  const wrap = el("div", { class: "view" }, speechBar(t), secs);
  setTimeout(refreshSpeechUI, 0);
  return wrap;
}
function panelLearn(t) {
  const cards = el("div", { class: "learns" });
  t.learn.forEach((c, i) => {
    const ref = `learn:${t.id}:${i}`;
    const saved = !!regFind(ref);
    cards.append(el("article", { class: "learn", style: subjStyle(t.s) },
      el("h3", { text: c.t }),
      el("p", { html: c.b }),
      el("button", { class: "savebtn", "aria-pressed": saved ? "true" : "false", onclick: () => {
        if (regFind(ref)) regRemoveRef(ref);
        else regAdd({ s: t.s, tid: t.id, src: "lernkarte", ref, title: `${t.title}: ${c.t}`, text: stripTags(c.b.replace(/<br\s*\/?>/g, "\n")) });
        render();
      } }, icon(saved ? "bookmarkOn" : "bookmark", 16), saved ? "Im Register" : "Ins Register")));
  });
  return el("div", { class: "view" }, el("p", { class: "muted", style: "margin:0", text: "Die wichtigsten Regeln zum Merken. Speichere sie in deinem Register, um sie später zu wiederholen." }), cards);
}

/* ---------- Beispiele ---------- */
const exState = {};
function panelExamples(t) {
  const list = el("div", { class: "examples" });
  (t.examples || []).forEach((ex, i) => list.append(mount(exampleCard(t, ex, i))));
  list.append(mount(tryCard(t)));
  return el("div", { class: "view" }, el("p", { class: "muted", style: "margin:0", text: "Überlege bei jedem Schritt selbst, bevor du den nächsten aufdeckst." }), list);
}
function mount(renderFn) {
  const box = el("div", { class: "mount" });
  const draw = () => box.replaceChildren(renderFn(draw));
  draw();
  return box;
}
function exampleCard(t, ex, i) {
  const key = `${t.id}:${i}`;
  return (draw) => {
    const shown = exState[key] || 0, done = shown > ex.steps.length;
    return el("article", { class: "excard" },
      el("div", { class: "eyebrow", text: `Beispiel ${i + 1}` }),
      el("h3", { text: ex.task }),
      el("ol", { class: "steps" }, ex.steps.slice(0, Math.min(shown, ex.steps.length)).map((st) => el("li", { text: st }))),
      done ? el("div", { class: "answerbox" }, el("strong", null, "Ergebnis: "), ex.answer) : null,
      el("div", { class: "btnrow" },
        !done ? el("button", { class: "btn", onclick: () => { exState[key] = shown + 1; draw(); } }, shown === 0 ? "Ersten Schritt zeigen" : shown < ex.steps.length ? "Nächster Schritt" : "Ergebnis zeigen") : null,
        !done ? el("button", { class: "btn ghost", onclick: () => { exState[key] = ex.steps.length + 1; draw(); } }, "Alles zeigen") : null,
        shown ? el("button", { class: "btn ghost", onclick: () => { exState[key] = 0; draw(); } }, "Von vorn") : null));
  };
}
function tryCard(t) {
  let q = null, done = false, res = null, showWay = false;
  const fresh = () => { q = topicQuestions(t, 1)[0]; done = false; res = null; showWay = false; };
  fresh();
  return (draw) => {
    const card = el("article", { class: "excard try" },
      el("div", { class: "eyebrow", text: GEN[t.id] ? "Probier's selbst – immer neue Aufgaben" : "Probier's selbst" }),
      el("h3", { text: q.q }));
    const finish = (input) => { res = check(q, input); done = true; if (res.ok) awardXP(2); draw(); };
    if (q.o) card.append(el("div", { class: "opts" }, q.shown.map((o) => el("button", { class: "opt" + (done ? (o === q.o[0] ? " ok" : "") : ""), disabled: done, onclick: () => finish(o) }, el("span", { text: o })))));
    else {
      const inp = el("input", { type: "text", class: "tryin", inputmode: q.t === "num" ? "decimal" : "text", placeholder: q.t === "frac" ? "z. B. 3/4" : "Antwort", "aria-label": "Deine Antwort", autocomplete: "off" });
      if (done) { inp.disabled = true; }
      card.append(el("form", { class: "answer", onsubmit: (e) => { e.preventDefault(); if (inp.value.trim()) finish(inp.value); else inp.focus(); } }, inp, el("button", { class: "btn", type: "submit", disabled: done }, "Prüfen")));
    }
    if (done) card.append(el("div", { class: "feedback " + (res.ok ? "ok" : "bad") },
      el("div", { class: "head", text: res.ok ? "Richtig! +2 XP" : "Nicht ganz." }),
      !res.ok ? el("p", null, "Richtige Antwort: ", el("strong", { text: answerText(q) })) : null,
      res.note ? el("p", { text: res.note }) : null));
    if (showWay) card.append(el("div", { class: "answerbox" }, el("strong", null, "Lösungsweg: "), stripTags(q.ex)));
    card.append(el("div", { class: "btnrow" },
      !showWay ? el("button", { class: "btn ghost", onclick: () => { showWay = true; draw(); } }, "Lösungsweg zeigen") : null,
      el("button", { class: "btn" + (done ? "" : " ghost"), onclick: () => { fresh(); draw(); } }, "Neue Aufgabe")));
    return card;
  };
}

/* ---------- Mitmachen ---------- */
function panelInteractive(t) {
  const items = [];
  if (t.widget && WIDGETS[t.widget]) items.push(mount(WIDGETS[t.widget]()));
  if (t.spot && t.spot.length) items.push(mount(spotGame(t)));
  if (t.match && t.match.length) items.push(mount(matchGame(t)));
  if (t.order) items.push(mount(orderGame(t)));
  return el("div", { class: "view" }, el("p", { class: "muted", style: "margin:0", text: "Hier kannst du ausprobieren, zuordnen und sortieren. Jede gelöste Übung bringt 5 XP." }), el("div", { class: "games" }, items));
}
function gameShell(title, hint, body, footer) {
  return el("article", { class: "game" }, el("div", { class: "eyebrow", text: title }), hint ? el("h3", { text: hint }) : null, body, footer || null);
}
function matchGame(t) {
  let pairs, rights, sel = null, done = new Set(), wrong = null, errors = 0;
  const reset = () => { pairs = shuffle(t.match).slice(0, 5); rights = shuffle(pairs.map((p) => p[1])); sel = null; done = new Set(); wrong = null; errors = 0; };
  reset();
  return (draw) => {
    const fin = done.size === pairs.length;
    const left = el("div", { class: "mcol" }, pairs.map((p, i) => el("button", { class: "mitem" + (done.has(i) ? " ok" : sel === i ? " sel" : ""), disabled: done.has(i) || fin, "aria-pressed": sel === i ? "true" : "false", onclick: () => { sel = i; wrong = null; draw(); } }, p[0])));
    const right = el("div", { class: "mcol" }, rights.map((r) => {
      const usedIdx = pairs.findIndex((p, i) => done.has(i) && p[1] === r);
      return el("button", { class: "mitem" + (usedIdx >= 0 ? " ok" : wrong === r ? " bad" : ""), disabled: usedIdx >= 0 || fin, onclick: () => {
        if (sel === null) { toast("Wähle zuerst links einen Begriff."); return; }
        if (pairs[sel][1] === r) { done.add(sel); sel = null; wrong = null; if (done.size === pairs.length) awardXP(5); }
        else { wrong = r; errors++; }
        draw();
      } }, r);
    }));
    return gameShell("Zuordnen", "Wähle links einen Begriff und dann rechts das Passende.", el("div", { class: "match" }, left, right),
      el("div", { class: "gamefoot" }, fin ? el("strong", { class: "okmsg", text: errors ? `Geschafft! (${errors} ${errors === 1 ? "Fehlversuch" : "Fehlversuche"}) +5 XP` : "Fehlerfrei geschafft! +5 XP" }) : el("span", { class: "muted", text: `${done.size} von ${pairs.length} Paaren` }),
        el("button", { class: "btn ghost", onclick: () => { reset(); draw(); } }, "Neu mischen")));
  };
}
function orderGame(t) {
  const items = t.order.items;
  let pool, placed, wrong, errors;
  const reset = () => { do { pool = shuffle(items); } while (items.length > 1 && pool.every((x, i) => x === items[i])); placed = []; wrong = null; errors = 0; };
  reset();
  return (draw) => {
    const fin = placed.length === items.length;
    return gameShell("Reihenfolge", t.order.prompt,
      el("div", { class: "order" },
        el("ol", { class: "placed" }, placed.map((x) => el("li", { text: x })), fin ? null : el("li", { class: "ph", text: "Tippe unten auf das nächste Element …" })),
        el("div", { class: "pool" }, pool.filter((x) => !placed.includes(x)).map((x) => el("button", { class: "mitem" + (wrong === x ? " bad" : ""), onclick: () => {
          if (x === items[placed.length]) { placed.push(x); wrong = null; if (placed.length === items.length) awardXP(5); }
          else { wrong = x; errors++; }
          draw();
        } }, x)))),
      el("div", { class: "gamefoot" }, fin ? el("strong", { class: "okmsg", text: errors ? `Richtig sortiert! (${errors} ${errors === 1 ? "Fehlversuch" : "Fehlversuche"}) +5 XP` : "Fehlerfrei sortiert! +5 XP" }) : el("span", { class: "muted", text: `${placed.length} von ${items.length}` }),
        el("button", { class: "btn ghost", onclick: () => { reset(); draw(); } }, "Neu mischen")));
  };
}
function spotTokens(text) {
  return text.split(" ").map((raw) => {
    const m = raw.match(/^([„“"(]*)\*(.+?)\*([.,!?;:“”"»)]*)$/);
    if (m) return { pre: m[1], word: m[2], post: m[3], target: true };
    const m2 = raw.match(/^([„“"(]*)(.*?)([.,!?;:“”"»)]*)$/);
    return { pre: m2[1], word: m2[2], post: m2[3], target: false };
  });
}
function spotGame(t) {
  let idx = Math.floor(Math.random() * t.spot.length), toks, picked, checked;
  const load = () => { toks = spotTokens(t.spot[idx].text); picked = new Set(); checked = false; };
  load();
  return (draw) => {
    const allRight = checked && toks.every((tk, i) => tk.target === picked.has(i));
    const sentence = el("p", { class: "spot" }, toks.map((tk, i) => {
      let cls = "word";
      if (picked.has(i)) cls += " picked";
      if (checked) { if (tk.target && picked.has(i)) cls += " ok"; else if (!tk.target && picked.has(i)) cls += " bad"; else if (tk.target) cls += " missed"; }
      return el("span", null, tk.pre, el("button", { class: cls, disabled: checked, "aria-pressed": picked.has(i) ? "true" : "false", onclick: () => { picked.has(i) ? picked.delete(i) : picked.add(i); draw(); } }, tk.word), tk.post, " ");
    }));
    return gameShell("Wort-Detektiv", t.spot[idx].prompt, sentence,
      el("div", { class: "gamefoot" },
        checked ? el("strong", { class: allRight ? "okmsg" : "badmsg", text: allRight ? "Alles richtig! +5 XP" : "Grün = richtig, rot = falsch markiert, gestrichelt = übersehen." }) : el("span", { class: "muted", text: "Tippe die Wörter an, dann auf „Prüfen“." }),
        el("div", { class: "btnrow" },
          !checked ? el("button", { class: "btn", disabled: !picked.size, onclick: () => { checked = true; if (toks.every((tk, i) => tk.target === picked.has(i))) awardXP(5); draw(); } }, "Prüfen") : null,
          checked && !allRight ? el("button", { class: "btn ghost", onclick: () => { load(); draw(); } }, "Nochmal") : null,
          t.spot.length > 1 ? el("button", { class: "btn" + (checked ? "" : " ghost"), onclick: () => { idx = (idx + 1) % t.spot.length; load(); draw(); } }, "Nächster Satz") : null)));
  };
}

/* ---------- Entdecker-Werkzeuge (Mathe) ---------- */
function svgEl(tag, attrs, ...kids) {
  const n = document.createElementNS(svgNS, tag);
  for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
  kids.forEach((k) => n.append(k));
  return n;
}
function slider(label, id, min, max, val, onInput) {
  const out = el("output", { for: id, text: String(val) });
  const inp = el("input", { type: "range", id, min, max, value: val, oninput: (e) => { out.textContent = e.target.value; onInput(Number(e.target.value)); } });
  return el("label", { class: "slider" }, el("span", null, label, " ", out), inp);
}
const WIDGETS = {
  runden: () => {
    let n = 74583, p = 1000;
    const names = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender", 10000: "Zehntausender" };
    return (draw) => {
      const digits = String(n).split("");
      const posOf = (pv) => digits.length - String(pv).length; // Index der Rundungsstelle
      const ri = posOf(p), di = ri + 1;
      const res = Math.round(n / p) * p, up = Number(digits[di]) >= 5;
      const inp = el("input", { type: "number", id: "rd-n", min: "100", max: "9999999", value: n, "aria-label": "Zahl" });
      inp.addEventListener("change", () => { const v = Math.floor(Number(inp.value)); if (v >= 100 && v <= 9999999) { n = v; draw(); } else { inp.value = n; toast("Bitte eine Zahl zwischen 100 und 9.999.999 eingeben."); } });
      const seg = el("div", { class: "seg" }, [10, 100, 1000, 10000].map((v) => el("button", { "aria-pressed": p === v ? "true" : "false", disabled: String(v).length > digits.length, onclick: () => { p = v; draw(); } }, names[v])));
      return gameShell("Runden-Labor", "Wähle eine Zahl und eine Stelle – sieh, wie gerundet wird.",
        el("div", { class: "lab" },
          el("div", { class: "labctl" }, el("label", { class: "slider" }, el("span", null, "Zahl"), inp), el("div", null, el("span", { class: "muted", style: "display:block;font-size:.85rem;margin-bottom:4px" }, "Runden auf"), seg)),
          ri < 0 ? el("p", { text: "Die Zahl ist zu klein für diese Stelle." }) : el("div", { class: "digits" }, digits.map((d, i) => el("span", { class: i === ri ? "dg r" : i === di ? "dg d" : i > di ? "dg z" : "dg", text: d }))),
          ri < 0 ? null : el("p", null, "Die Ziffer hinter der ", names[p], "stelle ist ", el("strong", { text: digits[di] }), up ? " – also aufrunden. " : " – also abrunden. ", "Ergebnis: ", el("strong", { text: fmt(res) })),
          el("p", { class: "muted", style: "margin:0;font-size:.9rem", text: "Blau: Rundungsstelle · Orange: entscheidende Ziffer" })));
    };
  },
  rechteck: () => {
    let a = 6, b = 4;
    return (draw) => {
      const u = 26, W = a * u + 2, H = b * u + 2;
      const g = svgEl("svg", { viewBox: `-1 -1 ${W + 2} ${H + 2}`, class: "labsvg", role: "img", "aria-label": `Rechteck ${a} mal ${b} Kästchen` });
      for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) g.append(svgEl("rect", { x: x * u + 1, y: y * u + 1, width: u - 2, height: u - 2, rx: 3, fill: "var(--c-mathe)", "fill-opacity": ".18", stroke: "var(--c-mathe)", "stroke-width": "1" }));
      g.append(svgEl("rect", { x: 0, y: 0, width: a * u, height: b * u, fill: "none", stroke: "var(--fg)", "stroke-width": "2" }));
      return gameShell("Rechteck-Labor", "Verändere Länge und Breite. Jedes Kästchen ist 1 cm².",
        el("div", { class: "lab" },
          el("div", { class: "labctl" }, slider("Länge a (cm):", "rc-a", 1, 12, a, (v) => { a = v; draw(); }), slider("Breite b (cm):", "rc-b", 1, 8, b, (v) => { b = v; draw(); })),
          el("div", { class: "svgbox" }, g),
          el("p", null, "Umfang: u = 2 · ", a, " + 2 · ", b, " = ", el("strong", { text: `${2 * a + 2 * b} cm` })),
          el("p", { style: "margin:0" }, "Flächeninhalt: A = ", a, " · ", b, " = ", el("strong", { text: `${a * b} cm²` }), a === b ? " – das ist ein Quadrat!" : "")));
    };
  },
  bruch: () => {
    let z = 3, n = 4;
    return (draw) => {
      const g = gcd(z, n) || 1, whole = Math.max(1, Math.ceil(z / n));
      const pies = svgEl("svg", { viewBox: `0 0 ${whole * 110} 110`, class: "labsvg", role: "img", "aria-label": `${z}/${n} als Kreisbild` });
      for (let k = 0; k < whole; k++) {
        const cx = k * 110 + 55, cy = 55, r = 48;
        for (let i = 0; i < n; i++) {
          const filled = k * n + i < z;
          const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
          const d = n === 1 ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z` : `M ${cx} ${cy} L ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z`;
          pies.append(svgEl("path", { d, fill: filled ? "var(--c-mathe)" : "var(--surface-2)", "fill-opacity": filled ? ".75" : "1", stroke: "var(--fg)", "stroke-width": "1.5" }));
        }
      }
      const kind = z < n ? "echter Bruch" : z === n ? "genau ein Ganzes" : "unechter Bruch";
      const mixed = z > n && z % n ? `${Math.floor(z / n)} ganze und ${z % n}/${n}` : z > n ? `${z / n} Ganze` : null;
      return gameShell("Bruch-Labor", "Stelle Zähler und Nenner ein und sieh dir den Bruch an.",
        el("div", { class: "lab" },
          el("div", { class: "labctl" }, slider("Zähler:", "br-z", 0, 24, z, (v) => { z = Math.min(v, n * 3); draw(); }), slider("Nenner:", "br-n", 1, 12, n, (v) => { n = v; z = Math.min(z, n * 3); draw(); })),
          el("div", { class: "svgbox" }, pies),
          el("div", { class: "facts" },
            el("span", null, el("strong", { text: `${z}/${n}` }), ` · ${kind}`),
            mixed ? el("span", { text: `= ${mixed}` }) : null,
            g > 1 && z ? el("span", { text: `gekürzt (durch ${g}): ${z / g}/${n / g}` }) : z ? el("span", { text: "lässt sich nicht kürzen" }) : null,
            el("span", { text: `als Dezimalzahl: ${fmt(Math.round(z / n * 1000) / 1000)}${(z / n * 1000) % 1 ? " (gerundet)" : ""}` }))));
    };
  },
  winkel: () => {
    let w = 60;
    return (draw) => {
      const type = w === 0 ? "Nullwinkel" : w < 90 ? "spitzer Winkel" : w === 90 ? "rechter Winkel" : w < 180 ? "stumpfer Winkel" : w === 180 ? "gestreckter Winkel" : w < 360 ? "überstumpfer Winkel" : "Vollwinkel";
      const cx = 110, cy = 110, R = 90, r = 34, rad = (w * Math.PI) / 180;
      const ex = cx + R * Math.cos(-rad), ey = cy + R * Math.sin(-rad);
      const ax = cx + r * Math.cos(-rad), ay = cy + r * Math.sin(-rad);
      const g = svgEl("svg", { viewBox: "0 0 220 220", class: "labsvg sq", role: "img", "aria-label": `Winkel von ${w} Grad` });
      if (w > 0 && w < 360) g.append(svgEl("path", { d: `M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 ${w > 180 ? 1 : 0} 0 ${ax} ${ay} Z`, fill: "var(--c-mathe)", "fill-opacity": ".25", stroke: "var(--c-mathe)" }));
      if (w === 360) g.append(svgEl("circle", { cx, cy, r, fill: "var(--c-mathe)", "fill-opacity": ".25", stroke: "var(--c-mathe)" }));
      if (w === 90) g.append(svgEl("rect", { x: cx, y: cy - 16, width: 16, height: 16, fill: "none", stroke: "var(--fg)" }));
      g.append(svgEl("line", { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: "var(--fg)", "stroke-width": "3", "stroke-linecap": "round" }));
      g.append(svgEl("line", { x1: cx, y1: cy, x2: ex, y2: ey, stroke: "var(--c-geschichte)", "stroke-width": "3", "stroke-linecap": "round" }));
      g.append(svgEl("circle", { cx, cy, r: 4, fill: "var(--fg)" }));
      return gameShell("Winkel-Labor", "Drehe den Schenkel und beobachte die Winkelart.",
        el("div", { class: "lab" },
          el("div", { class: "labctl" }, slider("Winkel (°):", "wk-w", 0, 360, w, (v) => { w = v; draw(); })),
          el("div", { class: "svgbox" }, g),
          el("p", { style: "margin:0" }, el("strong", { text: `${w}°` }), ` – ${type}`, w > 0 && w < 180 ? ` · Nebenwinkel: ${180 - w}°` : "")));
    };
  },
  quader: () => {
    let a = 4, b = 3, c = 2;
    return (draw) => {
      const u = 22, dx = 0.5 * u, dy = 0.35 * u;
      const W = a * u + b * dx + 10, H = c * u + b * dy + 10;
      const g = svgEl("svg", { viewBox: `-2 -2 ${W + 4} ${H + 4}`, class: "labsvg", role: "img", "aria-label": `Quader ${a} mal ${b} mal ${c}` });
      const ox = 4, oy = b * dy + 4;
      // von hinten nach vorn, unten nach oben zeichnen
      for (let k = b - 1; k >= 0; k--) for (let h = 0; h < c; h++) for (let i = 0; i < a; i++) {
        const x = ox + i * u + k * dx, y = oy + (c - 1 - h) * u - k * dy;
        g.append(svgEl("path", { d: `M ${x} ${y} l ${dx} ${-dy} h ${u} l ${-dx} ${dy} Z`, fill: "var(--c-mathe)", "fill-opacity": ".35", stroke: "var(--fg)", "stroke-width": ".8" }));
        g.append(svgEl("path", { d: `M ${x + u} ${y} l ${dx} ${-dy} v ${u} l ${-dx} ${dy} Z`, fill: "var(--c-mathe)", "fill-opacity": ".55", stroke: "var(--fg)", "stroke-width": ".8" }));
        g.append(svgEl("rect", { x, y, width: u, height: u, fill: "var(--c-mathe)", "fill-opacity": ".2", stroke: "var(--fg)", "stroke-width": ".8" }));
      }
      return gameShell("Quader-Labor", "Baue einen Quader aus 1-cm-Würfeln.",
        el("div", { class: "lab" },
          el("div", { class: "labctl" }, slider("Länge a:", "qd-a", 1, 6, a, (v) => { a = v; draw(); }), slider("Breite b:", "qd-b", 1, 5, b, (v) => { b = v; draw(); }), slider("Höhe c:", "qd-c", 1, 5, c, (v) => { c = v; draw(); })),
          el("div", { class: "svgbox" }, g),
          el("p", null, "Volumen: V = ", `${a} · ${b} · ${c} = `, el("strong", { text: `${a * b * c} cm³` }), ` (${a * b * c} Würfel)`),
          el("p", { style: "margin:0" }, "Oberfläche: O = 2 · (", `${a * b} + ${a * c} + ${b * c}) = `, el("strong", { text: `${2 * (a * b + a * c + b * c)} cm²` }), a === b && b === c ? " – ein Würfel!" : "")));
    };
  },
  sieb: () => {
    let marked = new Set(), checked = false;
    return (draw) => {
      const nums = Array.from({ length: 60 }, (_, i) => i + 1);
      const primes = nums.filter(isPrime);
      const right = checked && primes.every((p) => marked.has(p)) && [...marked].every(isPrime);
      const grid = el("div", { class: "sieve" }, nums.map((n) => {
        let cls = "sv";
        if (marked.has(n)) cls += " on";
        if (checked) { if (isPrime(n) && marked.has(n)) cls += " ok"; else if (!isPrime(n) && marked.has(n)) cls += " bad"; else if (isPrime(n)) cls += " missed"; }
        return el("button", { class: cls, disabled: checked, "aria-pressed": marked.has(n) ? "true" : "false", onclick: () => { marked.has(n) ? marked.delete(n) : marked.add(n); draw(); } }, String(n));
      }));
      return gameShell("Primzahl-Jagd", "Markiere alle Primzahlen von 1 bis 60.", grid,
        el("div", { class: "gamefoot" },
          checked ? el("strong", { class: right ? "okmsg" : "badmsg", text: right ? "Alle 17 Primzahlen gefunden! +5 XP" : "Grün = richtig, rot = keine Primzahl, gestrichelt = übersehen." }) : el("span", { class: "muted", text: `${marked.size} markiert` }),
          el("div", { class: "btnrow" },
            !checked ? el("button", { class: "btn", disabled: !marked.size, onclick: () => { checked = true; if (primes.every((p) => marked.has(p)) && [...marked].every(isPrime)) awardXP(5); draw(); } }, "Prüfen")
              : el("button", { class: "btn ghost", onclick: () => { marked = new Set(); checked = false; draw(); } }, "Nochmal"))));
    };
  }
};

/* ---------- Arbeitsblatt ---------- */
let sheet = null;
function openSheet(tid) { speechStop(); sheet = { tid, data: buildSheet(TOPIC[tid]), sol: false }; go({ name: "sheet" }); }
function lueckentext(t) {
  const cards = shuffle(t.learn.filter((c) => /<b>/.test(c.b)));
  const blanks = [], parts = [];
  for (const c of cards) {
    if (blanks.length >= 6 || parts.length >= 3) break;
    let used = 0;
    const html = c.b.replace(/<br\s*\/?>/g, " ").replace(/<b>(.*?)<\/b>/g, (m, inner) => {
      const term = stripTags(inner);
      const pieces = term.split(/,\s*/);
      // Bei Aufzählungen wird nur ein Wort der Liste zur Lücke
      const k = pieces.length > 1 ? Math.floor(Math.random() * pieces.length) : 0;
      const cand = pieces[k].trim();
      if (blanks.length < 6 && cand.length <= 32 && cand.length > 1 && !blanks.includes(cand) && Math.random() < 0.85) {
        blanks.push(cand); used++;
        pieces[k] = `\u0000${blanks.length}\u0000`;
        return pieces.join(", ");
      }
      return term;
    });
    if (used) parts.push({ title: c.t, text: stripTags(html.replace(/\u0000(\d+)\u0000/g, "[[$1]]")) });
  }
  return { parts, blanks };
}
function buildSheet(t) {
  const secs = [];
  const lt = lueckentext(t);
  if (lt.blanks.length) secs.push({ kind: "luecke", title: "Ergänze den Lückentext", ...lt, bank: shuffle(lt.blanks) });
  const qs = topicQuestions(t, GEN[t.id] ? 8 : 6);
  secs.push({ kind: "fragen", title: GEN[t.id] ? "Löse die Aufgaben" : "Beantworte die Fragen", qs });
  if (t.match && t.match.length) {
    const pairs = shuffle(t.match).slice(0, 5);
    secs.push({ kind: "zuordnen", title: "Ordne zu: Schreibe den passenden Buchstaben in das Kästchen", pairs, rights: shuffle(pairs.map((p) => p[1])) });
  }
  if (t.order) { let pool; do { pool = shuffle(t.order.items); } while (pool.every((x, i) => x === t.order.items[i])); secs.push({ kind: "ordnen", title: t.order.prompt + " Nummeriere.", items: t.order.items, pool }); }
  if (t.spot && t.spot.length) { const sp = pick(t.spot); secs.push({ kind: "markieren", title: sp.prompt.replace(/^Klicke (.*) an\.$/, "Unterstreiche $1.").replace(/^Klicke (.*?) an, (.*)$/, "Unterstreiche $1, $2").replace(/^Klicke (.*?) an (\(.*\))\.$/, "Unterstreiche $1 $2."), toks: spotTokens(sp.text) }); }
  return { secs, created: new Date() };
}
const LETTERS = "ABCDEFGH";
function sheetHTML(t, data, withSol) {
  const s = SUBJ[t.s];
  let h = `<header class="ws-head"><div class="ws-meta"><span>Name: ______________________</span><span>Klasse: ______</span><span>Datum: ______________</span></div>`
    + `<div class="ws-sub">${esc(s.name)} · Klasse ${t.g}</div><h1 class="ws-title">Arbeitsblatt: ${esc(t.title)}</h1></header>`;
  data.secs.forEach((sec, si) => {
    h += `<section class="ws-sec"><h2>${si + 1}. ${esc(sec.title)}</h2>`;
    if (sec.kind === "luecke") {
      h += `<div class="ws-bank"><strong>Wortspeicher:</strong> ${sec.bank.map(esc).join(" · ")}</div>`;
      sec.parts.forEach((p) => { h += `<p class="ws-lt"><strong>${esc(p.title)}:</strong> ${esc(p.text).replace(/\[\[(\d+)\]\]/g, '<span class="ws-gap">($1) ____________</span>')}</p>`; });
    } else if (sec.kind === "fragen") {
      h += `<ol class="ws-q">` + sec.qs.map((q) => {
        if (q.o) return `<li>${esc(q.q)}<div class="ws-opts">${q.shown.map((o) => `<span>☐ ${esc(o)}</span>`).join("")}</div></li>`;
        return `<li>${esc(q.q)}<div class="ws-line">Antwort: </div></li>`;
      }).join("") + `</ol>`;
    } else if (sec.kind === "zuordnen") {
      h += `<div class="ws-match"><ol>${sec.pairs.map((p) => `<li><span class="ws-box"></span> ${esc(p[0])}</li>`).join("")}</ol><ul>${sec.rights.map((r, i) => `<li><strong>${LETTERS[i]}</strong> ${esc(r)}</li>`).join("")}</ul></div>`;
    } else if (sec.kind === "ordnen") {
      h += `<ul class="ws-order">${sec.pool.map((x) => `<li><span class="ws-box"></span> ${esc(x)}</li>`).join("")}</ul>`;
    } else if (sec.kind === "markieren") {
      h += `<p class="ws-mark">${sec.toks.map((tk) => esc(tk.pre + tk.word + tk.post)).join(" ")}</p>`;
    }
    h += `</section>`;
  });
  if (withSol) {
    h += `<section class="ws-sol"><h2>Lösungen</h2><ol>`;
    data.secs.forEach((sec) => {
      let a = "";
      if (sec.kind === "luecke") a = sec.blanks.map((b, i) => `(${i + 1}) ${esc(b)}`).join(" · ");
      else if (sec.kind === "fragen") a = sec.qs.map((q, i) => `${i + 1}) ${esc(answerText(q))}`).join(" · ");
      else if (sec.kind === "zuordnen") a = sec.pairs.map((p, i) => `${i + 1} – ${LETTERS[sec.rights.indexOf(p[1])]}`).join(" · ");
      else if (sec.kind === "ordnen") a = sec.pool.map((x) => `${esc(x)}: ${sec.items.indexOf(x) + 1}`).join(" · ");
      else if (sec.kind === "markieren") a = sec.toks.filter((tk) => tk.target).map((tk) => esc(tk.word)).join(", ");
      h += `<li>${a}</li>`;
    });
    h += `</ol></section>`;
  }
  return h;
}
const SHEET_CSS = `
.ws{font-family:"Publico Text","Source Serif 4",Georgia,"Times New Roman",serif;color:#111;background:#fff;line-height:1.5;font-size:15px}
.ws-meta{display:flex;flex-wrap:wrap;gap:6px 24px;font-size:.9rem;margin-bottom:14px}
.ws-sub{font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:#555}
.ws-title{font-family:"Publico Text","Source Serif 4",Georgia,"Times New Roman",serif;font-size:1.6rem;margin:2px 0 6px;border-bottom:2px solid #111;padding-bottom:6px}
.ws-sec{margin-top:18px;break-inside:avoid}
.ws-sec h2,.ws-sol h2{font-size:1.05rem;margin:0 0 8px}
.ws-bank{border:1.5px dashed #888;border-radius:8px;padding:6px 10px;margin-bottom:8px}
.ws-lt{margin:6px 0}
.ws-gap{white-space:nowrap}
.ws-q{padding-left:22px;margin:0}.ws-q li{margin-bottom:10px}
.ws-opts{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:3px}
.ws-line{margin-top:6px;border-bottom:1px solid #999;height:24px;max-width:420px}
.ws-match{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ws-match ol,.ws-match ul,.ws-order{margin:0;padding-left:22px}.ws-match ul,.ws-order{list-style:none;padding-left:0}
.ws-match li,.ws-order li{margin-bottom:6px}
.ws-box{display:inline-block;width:22px;height:22px;border:1.5px solid #333;border-radius:4px;vertical-align:middle;margin-right:6px}
.ws-mark{font-size:1.05rem;line-height:2.2}
.ws-sol{margin-top:26px;border-top:2px dashed #999;padding-top:12px;font-size:.92rem}.ws-sol ol{padding-left:22px;margin:0}.ws-sol li{margin-bottom:6px}
`;
function sheetDocument(t, data) {
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Arbeitsblatt ${esc(t.title)}</title>`
    + `<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;700&display=swap"><style>*{border-radius:0!important}${SHEET_CSS}
body{margin:0;background:#fff}.page{max-width:780px;margin:0 auto;padding:28px 32px}
.ws-sol{break-before:page;page-break-before:always;border-top:none}
@page{size:A4;margin:16mm}@media print{.page{padding:0}}</style></head>`
    + `<body><div class="page ws">${sheetHTML(t, data, true)}</div></body></html>`;
}
let downloadsApi;
function viewSheet() {
  const t = TOPIC[sheet.tid];
  const paper = el("div", { class: "paper ws", id: "sheetpaper", html: sheetHTML(t, sheet.data, sheet.sol) });
  const dlBtn = el("button", { class: "btn ghost", id: "dlbtn", hidden: downloadsApi === null, onclick: downloadSheet }, icon("download", 18), "Herunterladen zum Drucken");
  return el("div", { class: "view", style: subjStyle(t.s) },
    el("div", { class: "subhead" }, el("button", { class: "back", onclick: () => { topicUI.tab = topicUI.tab || "theorie"; go({ name: "topic", tid: t.id }); } }, `← ${t.title}`),
      el("div", null, el("div", { class: "eyebrow", text: `${SUBJ[t.s].name} · Klasse ${t.g}` }), el("h1", { text: "Arbeitsblatt" }))),
    el("div", { class: "btnrow sheetbar" },
      el("button", { class: "btn", id: "newsheet", onclick: () => { sheet.data = buildSheet(t); sheet.sol = false; render(); toast("Neue Aufgaben erstellt"); } }, icon("shuffle", 18), "Neue Aufgaben"),
      el("button", { class: "btn ghost", id: "solbtn", "aria-pressed": sheet.sol ? "true" : "false", onclick: () => { sheet.sol = !sheet.sol; render(); } }, sheet.sol ? "Lösungen ausblenden" : "Lösungen anzeigen"),
      dlBtn,
      el("button", { class: "btn ghost", onclick: copySheet }, "Als Text kopieren")),
    el("p", { class: "muted", style: "margin:0", text: downloadsApi === null ? "Tipp: Mit „Als Text kopieren“ kannst du das Blatt in ein Textprogramm einfügen und ausdrucken." : "Die heruntergeladene Datei öffnest du im Browser und druckst sie aus. Die Lösungen stehen dort auf einer eigenen Seite." }),
    paper);
}
async function downloadSheet() {
  const t = TOPIC[sheet.tid];
  if (!downloadsApi) { toast("Herunterladen ist hier nicht möglich. Nutze „Als Text kopieren“."); return; }
  const slug = t.title.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const name = `Arbeitsblatt-${slug}.html`;
  try { await downloadsApi.save({ filename: name, data: sheetDocument(t, sheet.data) }); toast("Arbeitsblatt gespeichert"); }
  catch (e) {
    const c = e && e.code;
    if (c === "declined") return;
    if (c === "rate_limited") toast("Bitte kurz warten und noch einmal versuchen.");
    else toast("Herunterladen ist hier nicht möglich. Nutze „Als Text kopieren“.");
  }
}
function copySheet() {
  const t = TOPIC[sheet.tid];
  const tmp = el("div", { html: sheetHTML(t, sheet.data, true) });
  tmp.querySelectorAll("li, p, h1, h2, div").forEach((n) => n.append("\n"));
  tmp.querySelectorAll(".ws-box").forEach((n) => { n.textContent = "[  ]"; });
  const txt = tmp.textContent.replace(/\n{3,}/g, "\n\n").trim();
  const fallback = () => {
    const ta = el("textarea", { style: "position:fixed;left:-9999px;top:0" }); ta.value = txt; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); toast(ok ? "Arbeitsblatt kopiert (mit Lösungen am Ende)" : "Kopieren wird hier nicht unterstützt");
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast("Arbeitsblatt kopiert (mit Lösungen am Ende)"), fallback); else fallback(); } catch (e) { fallback(); }
}
function initDownloads() {
  if (!(window.claude && typeof window.claude.use === "function")) {
    // Eigenständige Seite (z. B. GitHub Pages): normaler Browser-Download
    downloadsApi = { save: ({ filename, data }) => {
      const url = URL.createObjectURL(new Blob([data], { type: "text/html;charset=utf-8" }));
      const a = el("a", { href: url, download: filename, style: "display:none" });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return Promise.resolve({ status: "saved" });
    } };
    return;
  }
  window.claude.use("downloads").then((d) => { downloadsApi = d || null; if (view.name === "sheet") render(); }).catch(() => { downloadsApi = null; });
}
