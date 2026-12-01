/* ===== Inhalte: angelehnt an den sächsischen Lehrplan Gymnasium, Klassen 5/6 =====
   Fragen-Format: {q, o:[richtig, falsch, falsch, falsch], ex}  (Optionen werden gemischt)
                  {q, t:"in", ans:["antwort", ...], ex}        (Eingabe, Text)
                  {q, t:"num", num:Zahl, ex}                     (Eingabe, Zahl)
                  {q, t:"frac", frac:[z,n], ex}                  (Eingabe, Bruch)            */

const SUBJECTS = [
  { id: "deutsch", name: "Deutsch", short: "De" },
  { id: "mathe", name: "Mathematik", short: "Ma" },
  { id: "bio", name: "Biologie", short: "Bio" },
  { id: "geschichte", name: "Geschichte", short: "Ge" },
  { id: "geo", name: "Geografie", short: "Geo" }
];

/* ---------- Hilfsfunktionen für Generatoren ---------- */
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const fmt = (n) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: 6 });
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function mcFrom(correct, pool, n = 3) {
  const others = shuffle(pool.filter((x) => x !== correct)).slice(0, n);
  return [correct, ...others];
}
function toRoman(n) {
  const map = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let s = "";
  for (const [v, r] of map) { while (n >= v) { s += r; n -= v; } }
  return s;
}
function isPrime(n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
const digitSum = (n) => String(n).split("").reduce((s, d) => s + Number(d), 0);

/* ---------- Generatoren (Mathe & Co.) ---------- */
const GEN = {
  "m5-zahlen": () => {
    const k = R(0, 3);
    if (k === 0) {
      const n = R(1000, 999999), p = pick([10, 100, 1000]);
      const names = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender" };
      return { q: `Runde ${fmt(n)} auf ${names[p]}.`, t: "num", num: Math.round(n / p) * p,
        ex: `Schau auf die Ziffer rechts neben der ${names[p]}stelle: Bei 0–4 rundest du ab, bei 5–9 auf. Ergebnis: ${fmt(Math.round(n / p) * p)}.` };
    }
    if (k === 1) {
      const n = R(1000000, 9999999), places = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Millionen"];
      const i = R(0, 6), d = Math.floor(n / 10 ** i) % 10;
      return { q: `Welche Ziffer steht in ${fmt(n)} an der ${places[i]}stelle?`, t: "num", num: d,
        ex: `Von rechts gezählt: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender, Millionen. An der ${places[i]}stelle steht die ${d}.` };
    }
    if (k === 2) {
      const n = R(4, 399);
      return { q: `Schreibe als Dezimalzahl: ${toRoman(n)}`, t: "num", num: n,
        ex: `I = 1, V = 5, X = 10, L = 50, C = 100. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen. ${toRoman(n)} = ${n}.` };
    }
    const n = R(4, 399);
    return { q: `Schreibe als römische Zahl: ${n}`, t: "in", ans: [toRoman(n)],
      ex: `Zerlege die Zahl in Hunderter, Zehner und Einer. ${n} = ${toRoman(n)}.` };
  },
  "m5-rechnen": () => {
    const k = R(0, 4);
    if (k === 0) { const a = R(2, 50), b = R(2, 12), c = R(2, 12);
      return { q: `Berechne: ${a} + ${b} · ${c}`, t: "num", num: a + b * c, ex: `Punkt vor Strich: Zuerst ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${a + b * c}.` }; }
    if (k === 1) { const a = R(2, 20), b = R(2, 20), c = R(2, 9);
      return { q: `Berechne: (${a} + ${b}) · ${c}`, t: "num", num: (a + b) * c, ex: `Klammern zuerst: ${a} + ${b} = ${a + b}, dann ${a + b} · ${c} = ${(a + b) * c}.` }; }
    if (k === 2) { const b = R(3, 9), q = R(3, 15), r = R(1, b - 1), a = b * q + r;
      return { q: `Welcher Rest bleibt bei ${a} : ${b}?`, t: "num", num: r, ex: `${b} · ${q} = ${b * q}. Bis ${a} fehlen noch ${r}. Also ${a} : ${b} = ${q} Rest ${r}.` }; }
    if (k === 3) { const m = R(11, 49);
      return { q: `Rechne geschickt: 4 · ${m} · 25`, t: "num", num: 100 * m, ex: `Vertauschungsgesetz: 4 · 25 = 100, und 100 · ${m} = ${100 * m}.` }; }
    const b = R(3, 12), q = R(12, 60);
    return { q: `Berechne: ${fmt(b * q)} : ${b}`, t: "num", num: q, ex: `Probe mit der Umkehraufgabe: ${q} · ${b} = ${b * q}.` };
  },
  "m5-groessen": () => {
    const conv = [["m", "cm", 100], ["km", "m", 1000], ["cm", "mm", 10], ["dm", "cm", 10], ["m", "dm", 10], ["kg", "g", 1000], ["t", "kg", 1000], ["g", "mg", 1000], ["h", "min", 60], ["min", "s", 60], ["Tage", "h", 24], ["€", "ct", 100]];
    if (R(0, 4) === 0) { const m = R(1, 9), c = R(1, 99);
      return { q: `Rechne um: ${m} m ${c} cm = ? cm`, t: "num", num: m * 100 + c, ex: `1 m = 100 cm, also ${m} m = ${m * 100} cm. Dazu ${c} cm: ${m * 100 + c} cm.` }; }
    const [big, small, f] = pick(conv), v = R(2, 40);
    if (R(0, 1) === 0) return { q: `Rechne um: ${fmt(v)} ${big} = ? ${small}`, t: "num", num: v * f, ex: `1 ${big} = ${fmt(f)} ${small}. Du multiplizierst mit ${fmt(f)}: ${fmt(v)} · ${fmt(f)} = ${fmt(v * f)}.` };
    return { q: `Rechne um: ${fmt(v * f)} ${small} = ? ${big}`, t: "num", num: v, ex: `1 ${big} = ${fmt(f)} ${small}. Du dividierst durch ${fmt(f)}: ${fmt(v * f)} : ${fmt(f)} = ${fmt(v)}.` };
  },
  "m5-geometrie": () => {
    const k = R(0, 3), a = R(2, 20), b = R(2, 20);
    if (k === 0) return { q: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist der Umfang in cm?`, t: "num", num: 2 * (a + b), ex: `u = 2 · (a + b) = 2 · (${a} + ${b}) = ${2 * (a + b)} cm.` };
    if (k === 1) return { q: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist der Flächeninhalt in cm²?`, t: "num", num: a * b, ex: `A = a · b = ${a} · ${b} = ${a * b} cm².` };
    if (k === 2) return { q: `Ein Quadrat hat die Seitenlänge ${a} cm. Wie groß ist der Flächeninhalt in cm²?`, t: "num", num: a * a, ex: `A = a · a = ${a} · ${a} = ${a * a} cm².` };
    return { q: `Ein Rechteck hat den Flächeninhalt ${a * b} cm² und ist ${a} cm lang. Wie breit ist es in cm?`, t: "num", num: b, ex: `b = A : a = ${a * b} : ${a} = ${b} cm.` };
  },
  "m6-brueche": () => {
    const k = R(0, 4);
    if (k === 0) { let b, a; do { b = R(2, 9); a = R(1, b - 1); } while (gcd(a, b) !== 1); const f = R(2, 6);
      return { q: `Kürze vollständig: ${a * f}/${b * f}`, t: "frac", frac: [a, b], ex: `Zähler und Nenner durch ${f} teilen: ${a * f}/${b * f} = ${a}/${b}.` }; }
    if (k === 1) { let b, a; do { b = R(2, 9); a = R(1, b - 1); } while (gcd(a, b) !== 1); const f = R(2, 8);
      return { q: `Erweitere: ${a}/${b} = ?/${b * f}  (Gib den Zähler ein.)`, t: "num", num: a * f, ex: `Der Nenner wurde mit ${f} multipliziert, also auch der Zähler: ${a} · ${f} = ${a * f}.` }; }
    if (k === 2) { const n = R(5, 12), a = R(1, n - 2), c = R(1, n - 1 - a), g = gcd(a + c, n);
      return { q: `Berechne und kürze vollständig: ${a}/${n} + ${c}/${n}`, t: "frac", frac: [(a + c) / g, n / g], ex: `Gleiche Nenner: Zähler addieren, Nenner bleibt. ${a + c}/${n}${g > 1 ? ` = ${(a + c) / g}/${n / g} (gekürzt mit ${g})` : ""}.` }; }
    if (k === 3) { const b = pick([2, 3, 4, 5, 10]), a = R(1, b - 1), t = b * R(2, 12);
      return { q: `Wie viel sind ${a}/${b} von ${t}?`, t: "num", num: t / b * a, ex: `Erst durch den Nenner teilen, dann mit dem Zähler malnehmen: ${t} : ${b} = ${t / b}, ${t / b} · ${a} = ${t / b * a}.` }; }
    let a, b, c, d, z, nn;
    do { b = pick([2, 3, 4, 6]); d = pick([2, 3, 4, 6]); a = R(1, b - 1); c = R(1, d - 1); nn = lcm(b, d); z = a * nn / b + c * nn / d; } while (b === d || z >= nn);
    const g = gcd(z, nn);
    return { q: `Berechne und kürze vollständig: ${a}/${b} + ${c}/${d}`, t: "frac", frac: [z / g, nn / g], ex: `Hauptnenner ${nn}: ${a * nn / b}/${nn} + ${c * nn / d}/${nn} = ${z}/${nn}${g > 1 ? ` = ${z / g}/${nn / g}` : ""}.` };
  },
  "m6-dezimal": () => {
    const k = R(0, 3);
    if (k === 0) { const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [1, 8], [3, 8], [1, 20], [7, 20], [9, 25], [27, 100]]);
      return { q: `Schreibe als Dezimalbruch: ${a}/${b}`, t: "num", num: a / b, ex: `Erweitere auf Zehntel, Hundertstel oder Tausendstel, oder rechne ${a} : ${b}. Ergebnis: ${fmt(a / b)}.` }; }
    if (k === 1) { const x = R(101, 999), y = R(101, 999);
      return { q: `Berechne: ${fmt(x / 100)} + ${fmt(y / 100)}`, t: "num", num: (x + y) / 100, ex: `Komma unter Komma schreiben und stellenweise addieren: ${fmt((x + y) / 100)}.` }; }
    if (k === 2) { const x = R(11, 9999), f = pick([10, 100, 1000]), mul = R(0, 1) === 0;
      const v = x / 100, res = mul ? x * f / 100 : x / (100 * f);
      return { q: `Berechne: ${fmt(v)} ${mul ? "·" : ":"} ${fmt(f)}`, t: "num", num: res, ex: `${mul ? "Mal" : "Geteilt durch"} ${fmt(f)} heißt: Komma um ${String(f).length - 1} Stelle(n) nach ${mul ? "rechts" : "links"} verschieben. Ergebnis: ${fmt(res)}.` }; }
    let a, b; do { a = R(1, 9); b = R(10, 99); } while (b === a * 10);
    const A = fmt(a / 10), B = fmt(b / 100), big = a * 10 > b ? A : B;
    return { q: `Welche Zahl ist größer: ${A} oder ${B}?`, o: [big, big === A ? B : A], ex: `Hänge eine Null an, damit beide gleich viele Nachkommastellen haben: ${fmt(a / 10)}0 und ${B}. Größer ist ${big}.` };
  },
  "m6-teiler": () => {
    const k = R(0, 3);
    if (k === 0) { const g = R(2, 12); let x, y; do { x = R(2, 9); y = R(2, 9); } while (x === y || gcd(x, y) !== 1);
      return { q: `Bestimme den ggT von ${g * x} und ${g * y}.`, t: "num", num: g, ex: `${g * x} = ${g} · ${x} und ${g * y} = ${g} · ${y}. Der größte gemeinsame Teiler ist ${g}.` }; }
    if (k === 1) { let a, b; do { a = R(2, 15); b = R(2, 15); } while (a === b);
      return { q: `Bestimme das kgV von ${a} und ${b}.`, t: "num", num: lcm(a, b), ex: `Vielfache von ${Math.max(a, b)} durchgehen, bis eines auch durch ${Math.min(a, b)} teilbar ist: kgV = ${lcm(a, b)}.` }; }
    if (k === 2) { const n = R(11, 99), p = isPrime(n); let f = 2; while (!p && n % f) f++;
      return { q: `Ist ${n} eine Primzahl?`, o: p ? ["Ja", "Nein"] : ["Nein", "Ja"], ex: p ? `${n} hat nur die Teiler 1 und ${n}, also ist ${n} eine Primzahl.` : `${n} = ${f} · ${n / f}. Also hat ${n} mehr als zwei Teiler und ist keine Primzahl.` }; }
    const n = R(100, 9999), d = pick([3, 9]), ok = n % d === 0;
    return { q: `Ist ${fmt(n)} durch ${d} teilbar?`, o: ok ? ["Ja", "Nein"] : ["Nein", "Ja"], ex: `Quersummenregel: ${String(n).split("").join(" + ")} = ${digitSum(n)}. ${digitSum(n)} ist ${ok ? "" : "nicht "}durch ${d} teilbar, also ist ${fmt(n)} ${ok ? "" : "nicht "}durch ${d} teilbar.` };
  },
  "m6-koerper": () => {
    const k = R(0, 4), a = R(2, 12), b = R(2, 12), c = R(2, 12);
    if (k === 0) return { q: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Berechne das Volumen in cm³.`, t: "num", num: a * b * c, ex: `V = a · b · c = ${a} · ${b} · ${c} = ${a * b * c} cm³.` };
    if (k === 1) return { q: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Berechne den Oberflächeninhalt in cm².`, t: "num", num: 2 * (a * b + a * c + b * c), ex: `O = 2 · (a·b + a·c + b·c) = 2 · (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)} cm².` };
    if (k === 2) return { q: `Ein Würfel hat die Kantenlänge ${a} cm. Berechne das Volumen in cm³.`, t: "num", num: a ** 3, ex: `V = a · a · a = ${a} · ${a} · ${a} = ${a ** 3} cm³.` };
    if (k === 3) return { q: `Ein Würfel hat die Kantenlänge ${a} cm. Berechne den Oberflächeninhalt in cm².`, t: "num", num: 6 * a * a, ex: `Ein Würfel hat 6 gleiche Quadrate: O = 6 · a · a = 6 · ${a * a} = ${6 * a * a} cm².` };
    const v = R(2, 30);
    return pick([
      { q: `Rechne um: ${v} l = ? ml`, t: "num", num: v * 1000, ex: `1 l = 1000 ml, also ${v} l = ${fmt(v * 1000)} ml.` },
      { q: `Rechne um: ${v} dm³ = ? cm³`, t: "num", num: v * 1000, ex: `Bei Volumeneinheiten ist die Umrechnungszahl 1000: ${v} dm³ = ${fmt(v * 1000)} cm³.` },
      { q: `Wie viele Liter sind ${v} dm³?`, t: "num", num: v, ex: `1 dm³ = 1 l, also ${v} dm³ = ${v} l.` }
    ]);
  },
  "m6-winkel": () => {
    const k = R(0, 3);
    if (k === 0) {
      const kinds = [["spitzer Winkel", () => R(1, 89)], ["rechter Winkel", () => 90], ["stumpfer Winkel", () => R(91, 179)], ["gestreckter Winkel", () => 180], ["überstumpfer Winkel", () => R(181, 359)], ["Vollwinkel", () => 360]];
      const [name, f] = pick(kinds), w = f();
      return { q: `Ein Winkel misst ${w}°. Was für ein Winkel ist das?`, o: mcFrom(name, kinds.map((x) => x[0])), ex: `spitz: unter 90°, recht: 90°, stumpf: zwischen 90° und 180°, gestreckt: 180°, überstumpf: zwischen 180° und 360°, Vollwinkel: 360°.` };
    }
    const a = R(10, 170);
    if (k === 1) return { q: `Ein Winkel ist ${a}° groß. Wie groß ist sein Nebenwinkel?`, t: "num", num: 180 - a, ex: `Nebenwinkel ergänzen sich zu 180°: 180° − ${a}° = ${180 - a}°.` };
    if (k === 2) return { q: `Ein Winkel ist ${a}° groß. Wie groß ist sein Scheitelwinkel?`, t: "num", num: a, ex: `Scheitelwinkel liegen sich gegenüber und sind gleich groß: ${a}°.` };
    const x = R(20, 100), y = R(20, 160 - x);
    return { q: `In einem Dreieck sind zwei Winkel ${x}° und ${y}° groß. Wie groß ist der dritte Winkel?`, t: "num", num: 180 - x - y, ex: `Die Innenwinkelsumme im Dreieck beträgt 180°: 180° − ${x}° − ${y}° = ${180 - x - y}°.` };
  },
  "g5-zeit": () => {
    if (R(0, 1) === 0) { const y = R(101, 2025);
      return { q: `Zu welchem Jahrhundert gehört das Jahr ${y} n. Chr.? (Zahl eingeben)`, t: "num", num: Math.ceil(y / 100), ex: `Das 1. Jahrhundert umfasst die Jahre 1 bis 100. Darum gehört ${y} zum ${Math.ceil(y / 100)}. Jahrhundert.` }; }
    const y = R(101, 3000);
    return { q: `Zu welchem Jahrhundert gehört das Jahr ${y} v. Chr.? (Zahl eingeben)`, t: "num", num: Math.ceil(y / 100), ex: `Vor Christus wird rückwärts gezählt: Die Jahre 100 bis 1 v. Chr. bilden das 1. Jahrhundert v. Chr. Also: ${Math.ceil(y / 100)}. Jahrhundert v. Chr.` };
  },
  "geo5-deutschland": () => {
    const bl = { "Baden-Württemberg": "Stuttgart", "Bayern": "München", "Brandenburg": "Potsdam", "Hessen": "Wiesbaden", "Mecklenburg-Vorpommern": "Schwerin", "Niedersachsen": "Hannover", "Nordrhein-Westfalen": "Düsseldorf", "Rheinland-Pfalz": "Mainz", "Saarland": "Saarbrücken", "Sachsen": "Dresden", "Sachsen-Anhalt": "Magdeburg", "Schleswig-Holstein": "Kiel", "Thüringen": "Erfurt" };
    const land = pick(Object.keys(bl));
    return { q: `Wie heißt die Landeshauptstadt von ${land}?`, o: mcFrom(bl[land], Object.values(bl)), ex: `Die Landeshauptstadt von ${land} ist ${bl[land]}.` };
  },
  "geo6-europa": () => {
    const eu = { "Frankreich": "Paris", "Italien": "Rom", "Spanien": "Madrid", "Polen": "Warschau", "Tschechien": "Prag", "Österreich": "Wien", "Schweiz": "Bern", "Niederlande": "Amsterdam", "Belgien": "Brüssel", "Dänemark": "Kopenhagen", "Schweden": "Stockholm", "Norwegen": "Oslo", "Finnland": "Helsinki", "Portugal": "Lissabon", "Griechenland": "Athen", "Ungarn": "Budapest", "Irland": "Dublin", "Vereinigtes Königreich": "London", "Kroatien": "Zagreb", "Slowakei": "Bratislava", "Rumänien": "Bukarest", "Bulgarien": "Sofia", "Estland": "Tallinn", "Lettland": "Riga", "Litauen": "Vilnius", "Slowenien": "Ljubljana" };
    const land = pick(Object.keys(eu));
    return { q: `Wie heißt die Hauptstadt von ${land}?`, o: mcFrom(eu[land], Object.values(eu)), ex: `Die Hauptstadt von ${land} ist ${eu[land]}.` };
  },
  "geo5-orient": () => {
    const s = pick([25000, 50000, 100000, 200000]), cm = R(2, 9);
    const scale = `1 : ${fmt(s)}`;
    if (s < 100000) return { q: `Auf einer Karte im Maßstab ${scale} sind zwei Orte ${cm} cm voneinander entfernt. Wie weit ist das in Wirklichkeit in Metern?`, t: "num", num: cm * s / 100, ex: `1 cm auf der Karte sind ${fmt(s)} cm = ${fmt(s / 100)} m in der Wirklichkeit. ${cm} · ${fmt(s / 100)} m = ${fmt(cm * s / 100)} m.` };
    return { q: `Auf einer Karte im Maßstab ${scale} sind zwei Orte ${cm} cm voneinander entfernt. Wie weit ist das in Wirklichkeit in Kilometern?`, t: "num", num: cm * s / 100000, ex: `1 cm auf der Karte sind ${fmt(s)} cm = ${fmt(s / 100000)} km. ${cm} · ${fmt(s / 100000)} km = ${fmt(cm * s / 100000)} km.` };
  }
};

/* ---------- Themen ---------- */
const TOPICS = [
  /* ================= DEUTSCH ================= */
  { id: "d5-wortarten", s: "deutsch", g: 5, title: "Wortarten",
    learn: [
      { t: "Nomen (Substantive)", b: "Bezeichnen Lebewesen, Dinge, Gefühle und Gedanken: <b>Hund, Tisch, Freude</b>. Sie werden großgeschrieben und haben ein Genus (der, die, das), einen Numerus (Einzahl/Mehrzahl) und einen Kasus (Fall)." },
      { t: "Verben", b: "Sagen, was jemand tut oder was geschieht: <b>laufen, regnen, sein</b>. Verben werden konjugiert (gebeugt): ich laufe, du läufst, er läuft." },
      { t: "Adjektive", b: "Beschreiben Eigenschaften: <b>groß, leise, rot</b>. Viele lassen sich steigern: Positiv (schnell), Komparativ (schneller), Superlativ (am schnellsten)." },
      { t: "Pronomen", b: "Stehen für ein Nomen oder begleiten es. Personalpronomen: <b>ich, du, er, sie, es, wir, ihr, sie</b>. Possessivpronomen zeigen Besitz: <b>mein, dein, sein, unser</b>." },
      { t: "Präpositionen", b: "Zeigen Verhältnisse von Ort, Zeit oder Grund: <b>auf, unter, nach, wegen</b>. Sie bestimmen den Fall des folgenden Nomens: mit dem Rad (Dativ), für den Hund (Akkusativ)." }
    ],
    qs: [
      { q: "Welche Wortart ist „Freude“?", o: ["Nomen", "Verb", "Adjektiv", "Pronomen"], ex: "Gefühle sind Nomen (abstrakte Nomen). Man schreibt sie groß: die Freude." },
      { q: "„Der Hund läuft schnell.“ Welche Wortart ist „schnell“?", o: ["Adjektiv", "Nomen", "Verb", "Präposition"], ex: "„schnell“ beschreibt, wie der Hund läuft. Es ist ein Adjektiv (hier als Beifügung zum Verb gebraucht)." },
      { q: "Wie lautet der Komparativ von „gut“?", o: ["besser", "guter", "am besten", "güter"], ex: "gut – besser – am besten. „gut“ wird unregelmäßig gesteigert." },
      { q: "Welches Wort ist ein Personalpronomen?", o: ["wir", "unser", "unter", "schön"], ex: "Personalpronomen stehen für Personen: ich, du, er, sie, es, wir, ihr, sie. „unser“ ist ein Possessivpronomen." },
      { q: "„Die Katze liegt unter dem Tisch.“ Welche Wortart ist „unter“?", o: ["Präposition", "Artikel", "Adjektiv", "Verb"], ex: "„unter“ beschreibt die Lage (Ort) und ist eine Präposition. Danach folgt hier der Dativ: unter dem Tisch." },
      { q: "Welches Wort ist ein Verb?", o: ["schwimmen", "Schwimmbad", "nass", "Wasser"], ex: "„schwimmen“ beschreibt eine Tätigkeit. Man kann es konjugieren: ich schwimme, du schwimmst." },
      { q: "Welcher Artikel ist ein unbestimmter Artikel?", o: ["ein", "der", "die", "das"], ex: "Unbestimmte Artikel: ein, eine. Bestimmte Artikel: der, die, das." },
      { q: "Wie viele Nomen stehen im Satz: „Die Kinder spielen im Garten mit einem Ball.“?", o: ["3", "2", "4", "5"], ex: "Kinder, Garten, Ball – drei Nomen." },
      { q: "Welches Adjektiv steht im Superlativ?", o: ["am höchsten", "höher", "hoch", "Höhe"], ex: "Der Superlativ ist die höchste Steigerungsstufe: hoch – höher – am höchsten." },
      { q: "Setze das passende Possessivpronomen ein: „Das Fahrrad gehört mir. Das ist ___ Fahrrad.“", t: "in", ans: ["mein"], ex: "Possessivpronomen zeigen, wem etwas gehört: mein Fahrrad." }
    ] },
  { id: "d5-satzglieder", s: "deutsch", g: 5, title: "Satzglieder",
    learn: [
      { t: "Umstellprobe", b: "Wörter, die beim Umstellen eines Satzes immer zusammenbleiben, bilden ein Satzglied. <b>Lena | liest | ein Buch.</b> → <b>Ein Buch | liest | Lena.</b>" },
      { t: "Subjekt und Prädikat", b: "Das <b>Subjekt</b> erfragst du mit „Wer oder was?“. Das <b>Prädikat</b> ist das Verb und sagt, was jemand tut. Im Aussagesatz steht das gebeugte Verb an zweiter Stelle." },
      { t: "Objekte", b: "<b>Akkusativobjekt:</b> Wen oder was? (Ich sehe <b>den Hund</b>.)<br><b>Dativobjekt:</b> Wem? (Ich helfe <b>meiner Oma</b>.)" },
      { t: "Adverbiale Bestimmungen", b: "Geben Umstände an: <b>Zeit</b> (Wann?), <b>Ort</b> (Wo?), <b>Art und Weise</b> (Wie?), <b>Grund</b> (Warum?)." }
    ],
    qs: [
      { q: "Mit welcher Frage ermittelst du das Subjekt?", o: ["Wer oder was?", "Wem?", "Wen oder was?", "Wann?"], ex: "Das Subjekt erfragst du mit „Wer oder was?“." },
      { q: "„Lena schenkt ihrem Bruder ein Buch.“ Was ist das Dativobjekt?", o: ["ihrem Bruder", "Lena", "ein Buch", "schenkt"], ex: "Wem schenkt Lena ein Buch? – ihrem Bruder. Das ist das Dativobjekt." },
      { q: "„Lena schenkt ihrem Bruder ein Buch.“ Was ist das Akkusativobjekt?", o: ["ein Buch", "ihrem Bruder", "Lena", "schenkt"], ex: "Wen oder was schenkt Lena? – ein Buch. Das ist das Akkusativobjekt." },
      { q: "Mit welcher Probe findest du heraus, welche Wörter ein Satzglied bilden?", o: ["Umstellprobe", "Klangprobe", "Verlängerungsprobe", "Rechenprobe"], ex: "Bei der Umstellprobe stellst du den Satz um. Was zusammenbleibt, ist ein Satzglied." },
      { q: "„Am Morgen fährt der Bus pünktlich ab.“ – Was ist „Am Morgen“?", o: ["adverbiale Bestimmung der Zeit", "adverbiale Bestimmung des Ortes", "Subjekt", "Akkusativobjekt"], ex: "Wann fährt der Bus ab? – Am Morgen. Das ist eine Zeitangabe." },
      { q: "Wie viele Satzglieder hat der Satz „Der kleine Hund bellt laut.“?", o: ["3", "2", "4", "5"], ex: "Der kleine Hund | bellt | laut. „Der kleine Hund“ bleibt beim Umstellen zusammen." },
      { q: "„Morgen besuchen wir das Museum.“ Was ist das Prädikat?", o: ["besuchen", "Morgen", "wir", "das Museum"], ex: "Das Prädikat ist das gebeugte Verb: besuchen." },
      { q: "Nach welchem Satzglied fragst du mit „Wem?“", o: ["Dativobjekt", "Akkusativobjekt", "Subjekt", "Prädikat"], ex: "„Wem?“ fragt nach dem Dativobjekt." },
      { q: "„Wegen des Regens bleiben wir drinnen.“ Was gibt „Wegen des Regens“ an?", o: ["den Grund", "die Zeit", "den Ort", "die Art und Weise"], ex: "Warum bleiben wir drinnen? – Wegen des Regens. Das ist eine adverbiale Bestimmung des Grundes." }
    ] },
  { id: "d5-rechtschreibung", s: "deutsch", g: 5, title: "Rechtschreibung",
    learn: [
      { t: "das oder dass?", b: "Kannst du das Wort durch <b>dieses, jenes</b> oder <b>welches</b> ersetzen, schreibst du <b>das</b>. Sonst ist es die Konjunktion <b>dass</b>: Ich hoffe, dass du kommst." },
      { t: "s, ss oder ß?", b: "Nach einem <b>langen Vokal</b> oder Doppellaut steht <b>ß</b>: Straße, heißen. Nach einem <b>kurzen Vokal</b> steht <b>ss</b>: Fluss, essen." },
      { t: "Großschreibung", b: "Nomen schreibt man groß. Auch Verben und Adjektive werden zu Nomen, wenn ein Artikel davorsteht: <b>das Lesen, beim Schwimmen, etwas Schönes</b>." },
      { t: "Ableiten und Verlängern", b: "Bei ä/e und äu/eu hilft ein verwandtes Wort: <b>Bäume</b> von Baum. Bei b/p, d/t, g/k hilft Verlängern: Hun<b>d</b> → Hun<b>d</b>e." }
    ],
    qs: [
      { q: "Ergänze: „Ich hoffe, ___ du morgen kommst.“", o: ["dass", "das"], ex: "Man kann es nicht durch „dieses“ oder „welches“ ersetzen. Es ist die Konjunktion „dass“." },
      { q: "Ergänze: „Das Buch, ___ auf dem Tisch liegt, gehört mir.“", o: ["das", "dass"], ex: "Ersatzprobe: „Das Buch, welches auf dem Tisch liegt …“ – also „das“." },
      { q: "Welches Wort ist richtig geschrieben?", o: ["Straße", "Strasse", "Strase", "Sraße"], ex: "Langer Vokal a, danach ß: Straße." },
      { q: "Welche Form ist richtig? „Gestern ___ er einen Apfel.“ (essen)", o: ["aß", "ass", "as", "aas"], ex: "Im Präteritum wird das a lang gesprochen, deshalb ß: er aß." },
      { q: "Welche Schreibweise ist richtig?", o: ["beim Lesen", "beim lesen", "Beim lesen", "bei'm Lesen"], ex: "„beim“ (= bei dem) enthält einen Artikel. Das Verb wird zum Nomen und großgeschrieben." },
      { q: "Warum schreibt man „Bäume“ mit ä?", o: ["Es kommt von „Baum“.", "Weil es sich so anhört.", "Alle Mehrzahlformen haben ä.", "Das ist eine Ausnahme ohne Regel."], ex: "Ableiten: Bäume kommt von Baum. Darum äu statt eu." },
      { q: "Welches Wort ist richtig geschrieben?", o: ["Fluss", "Fluß", "Flus", "Fluhs"], ex: "Kurzer Vokal u, danach ss: Fluss. „Fluß“ ist die alte Schreibweise." },
      { q: "Welches Wort ist richtig geschrieben?", o: ["Fahrrad", "Farrad", "Fahrad", "Fahhrad"], ex: "Fahrrad setzt sich aus „fahr(en)“ und „Rad“ zusammen – darum hr und rr." },
      { q: "Ergänze „das“ oder „dass“: „Ich weiß, ___ es heute regnet.“", t: "in", ans: ["dass"], ex: "„dieses“ oder „welches“ passt nicht – also „dass“." },
      { q: "Wie schreibt man den Plural von „Hund“ richtig? (Tipp zum Verlängern)", o: ["Hunde", "Hunte", "Hünde", "Hundte"], ex: "Verlängern: Hund → Hunde. Du hörst das d, deshalb schreibt man auch „Hund“ mit d." }
    ] },
  { id: "d5-zeitformen", s: "deutsch", g: 5, title: "Zeitformen des Verbs",
    learn: [
      { t: "Präsens und Präteritum", b: "<b>Präsens</b> (Gegenwart): ich spiele. <b>Präteritum</b> (1. Vergangenheit): ich spielte, ich ging. Das Präteritum nutzt man oft beim schriftlichen Erzählen." },
      { t: "Perfekt", b: "Zusammengesetzt aus <b>haben</b> oder <b>sein</b> + Partizip II: ich <b>habe</b> gespielt, ich <b>bin</b> gelaufen. Typisch für mündliches Erzählen." },
      { t: "Plusquamperfekt", b: "Vorvergangenheit: <b>hatte</b> oder <b>war</b> + Partizip II. Es zeigt, was vor etwas anderem in der Vergangenheit geschah: Nachdem ich gegessen <b>hatte</b>, ging ich los." },
      { t: "Futur I", b: "Zukunft: <b>werden</b> + Infinitiv: Wir <b>werden</b> morgen verreisen." }
    ],
    qs: [
      { q: "„Ich bin gelaufen.“ Welche Zeitform ist das?", o: ["Perfekt", "Präteritum", "Plusquamperfekt", "Präsens"], ex: "sein (bin) + Partizip II (gelaufen) = Perfekt." },
      { q: "„Sie las ein Buch.“ Welche Zeitform ist das?", o: ["Präteritum", "Perfekt", "Präsens", "Futur I"], ex: "„las“ ist die Präteritumform von „lesen“." },
      { q: "„Wir werden morgen verreisen.“ Welche Zeitform ist das?", o: ["Futur I", "Präsens", "Perfekt", "Plusquamperfekt"], ex: "werden + Infinitiv = Futur I." },
      { q: "„Er hatte schon gegessen.“ Welche Zeitform ist das?", o: ["Plusquamperfekt", "Perfekt", "Präteritum", "Futur I"], ex: "hatte + Partizip II = Plusquamperfekt." },
      { q: "Wie heißt das Präteritum von „gehen“? (ich …)", o: ["ging", "gang", "gehte", "gegangen"], ex: "gehen ist ein starkes Verb: ich ging." },
      { q: "Wie heißt das Partizip II von „schreiben“?", o: ["geschrieben", "geschreibt", "schrieb", "geschriebt"], ex: "schreiben – schrieb – geschrieben." },
      { q: "Welche Zeitform nutzt man meist beim schriftlichen Erzählen?", o: ["Präteritum", "Futur I", "Präsens", "Plusquamperfekt"], ex: "Geschichten und Märchen werden meist im Präteritum erzählt." },
      { q: "Setze ins Perfekt: „Ich spiele.“ → „Ich habe ___.“", t: "in", ans: ["gespielt"], ex: "haben + Partizip II: Ich habe gespielt." },
      { q: "Setze ins Präteritum: „Wir lachen.“ → „Wir ___.“", t: "in", ans: ["lachten"], ex: "Schwaches Verb: Endung -te: wir lachten." }
    ] },
  { id: "d6-textsorten", s: "deutsch", g: 6, title: "Märchen, Fabel, Sage",
    learn: [
      { t: "Märchen", b: "Beginnen oft mit <b>„Es war einmal …“</b>. Ort und Zeit sind unbestimmt, es gibt Zauberwesen und magische Zahlen (3, 7, 12). Am Ende siegt das Gute. Bekannte Sammler: <b>die Brüder Grimm</b>." },
      { t: "Fabel", b: "Kurze Geschichte, in der <b>Tiere</b> wie Menschen sprechen und handeln. Sie haben typische Eigenschaften (der listige Fuchs). Am Ende steht eine <b>Lehre</b>. Berühmter Fabeldichter: <b>Äsop</b>." },
      { t: "Sage", b: "Hat einen <b>wahren Kern</b>: Sie spielt an einem bestimmten Ort oder erzählt von echten Personen, enthält aber auch Erfundenes. Viele Sagen erklären Burgen, Felsen oder Ortsnamen." }
    ],
    qs: [
      { q: "Welche Textsorte hat Tiere als Hauptfiguren und am Ende eine Lehre?", o: ["Fabel", "Märchen", "Sage", "Gedicht"], ex: "In Fabeln handeln Tiere wie Menschen, und am Ende steht eine Lehre (Moral)." },
      { q: "Wer sammelte viele bekannte deutsche Märchen?", o: ["die Brüder Grimm", "Goethe und Schiller", "Äsop", "Martin Luther"], ex: "Jacob und Wilhelm Grimm veröffentlichten ab 1812 ihre „Kinder- und Hausmärchen“." },
      { q: "Welche Textsorte hat einen wahren Kern und spielt an einem bestimmten Ort?", o: ["Sage", "Märchen", "Fabel", "Witz"], ex: "Sagen beziehen sich auf echte Orte oder Personen." },
      { q: "Wie beginnen Märchen oft?", o: ["„Es war einmal …“", "„Liebe Leserinnen und Leser …“", "„Am 3. Mai 1850 …“", "„Achtung, Achtung …“"], ex: "„Es war einmal“ zeigt: Zeit und Ort sind unbestimmt." },
      { q: "Welcher griechische Dichter gilt als Vater der Fabel?", o: ["Äsop", "Homer", "Platon", "Sokrates"], ex: "Äsop lebte im 6. Jahrhundert v. Chr. Viele Fabeln gehen auf ihn zurück." },
      { q: "Welche Zahl ist eine typische Märchenzahl?", o: ["7", "5", "10", "8"], ex: "Typische Märchenzahlen sind 3, 7 und 12 (z. B. sieben Zwerge)." },
      { q: "In der Fabel „Der Fuchs und der Rabe“ ist der Fuchs …", o: ["listig", "dumm", "ehrlich", "ängstlich"], ex: "Der Fuchs schmeichelt dem Raben, bis dieser singt und den Käse fallen lässt." },
      { q: "Wo und wann spielen Märchen meist?", o: ["an unbestimmten Orten zu unbestimmter Zeit", "in einer bestimmten Stadt", "in der Zukunft", "genau im Jahr 1500"], ex: "Märchen legen sich nicht fest: „in einem Königreich“, „vor langer Zeit“." }
    ] },
  { id: "d6-satzbau", s: "deutsch", g: 6, title: "Sätze und Kommas",
    learn: [
      { t: "Satzarten", b: "<b>Aussagesatz</b> (.), <b>Fragesatz</b> (?), <b>Aufforderungssatz</b> (!)." },
      { t: "Hauptsatz und Nebensatz", b: "Im <b>Hauptsatz</b> steht das gebeugte Verb an 2. Stelle. Im <b>Nebensatz</b> steht es am Ende. Nebensätze beginnen oft mit <b>weil, dass, obwohl, wenn, als</b>. Dazwischen steht ein Komma." },
      { t: "Satzreihe und Satzgefüge", b: "<b>Satzreihe:</b> Hauptsatz + Hauptsatz. <b>Satzgefüge:</b> Hauptsatz + Nebensatz." },
      { t: "Aufzählungen und wörtliche Rede", b: "In Aufzählungen trennt ein Komma die Glieder, aber nicht vor <b>und</b> / <b>oder</b>. Wörtliche Rede: Sie sagte: <b>„Ich komme gleich.“</b>" }
    ],
    qs: [
      { q: "Wo steht im Nebensatz das gebeugte Verb?", o: ["am Ende", "an erster Stelle", "an zweiter Stelle", "in der Mitte"], ex: "„…, weil es heute regnet.“ Das gebeugte Verb steht am Ende." },
      { q: "Welcher Satz ist richtig?", o: ["Ich bleibe zu Hause, weil es regnet.", "Ich bleibe zu Hause weil, es regnet.", "Ich bleibe, zu Hause weil es regnet.", "Ich bleibe zu Hause weil es regnet."], ex: "Das Komma steht vor der Konjunktion, die den Nebensatz einleitet." },
      { q: "Welche Aufzählung ist richtig?", o: ["Äpfel, Birnen und Bananen", "Äpfel, Birnen, und Bananen", "Äpfel Birnen, und Bananen", "Äpfel, Birnen und, Bananen"], ex: "Vor „und“ steht in Aufzählungen kein Komma." },
      { q: "Welche Konjunktion leitet einen Nebensatz ein?", o: ["obwohl", "und", "aber", "oder"], ex: "„obwohl“ leitet einen Nebensatz ein. „und, aber, oder“ verbinden Hauptsätze." },
      { q: "„Mach bitte das Fenster zu!“ Welche Satzart ist das?", o: ["Aufforderungssatz", "Fragesatz", "Aussagesatz", "Nebensatz"], ex: "Jemand wird zu etwas aufgefordert, am Ende steht ein Ausrufezeichen." },
      { q: "Welche Zeichensetzung ist richtig?", o: ["Sie sagte: „Ich komme gleich.“", "Sie sagte „Ich komme gleich“.", "Sie sagte, „Ich komme gleich.“", "Sie sagte: Ich komme gleich."], ex: "Nach dem Redebegleitsatz steht ein Doppelpunkt, die wörtliche Rede steht in Anführungszeichen." },
      { q: "Was ist eine Satzreihe?", o: ["zwei verbundene Hauptsätze", "ein Hauptsatz und ein Nebensatz", "eine Aufzählung", "ein sehr langer Nebensatz"], ex: "Satzreihe: Hauptsatz + Hauptsatz, z. B. „Es regnet, aber wir gehen raus.“" }
    ] },

  /* ================= MATHE ================= */
  { id: "m5-zahlen", s: "mathe", g: 5, title: "Natürliche Zahlen", gen: true,
    learn: [
      { t: "Stellenwerttafel", b: "Jede Stelle ist 10-mal so viel wert wie die rechts daneben: Einer, Zehner, Hunderter, Tausender … 1 Million = 1.000.000 (6 Nullen), 1 Milliarde = 1.000.000.000 (9 Nullen)." },
      { t: "Runden", b: "Schau auf die Ziffer <b>rechts</b> von der Rundungsstelle: <b>0–4</b> abrunden, <b>5–9</b> aufrunden. 3.648 auf Hunderter: 3.600 (wegen der 4)." },
      { t: "Römische Zahlen", b: "<b>I</b> = 1, <b>V</b> = 5, <b>X</b> = 10, <b>L</b> = 50, <b>C</b> = 100, <b>D</b> = 500, <b>M</b> = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90." }
    ],
    qs: [
      { q: "Wie viele Nullen hat eine Million?", o: ["6", "5", "7", "9"], ex: "1.000.000 – sechs Nullen." },
      { q: "Was ist der Nachfolger von 9.999?", o: ["10.000", "9.998", "10.999", "9.000"], ex: "Der Nachfolger ist die nächstgrößere natürliche Zahl: 9.999 + 1 = 10.000." },
      { q: "Wie viele Nullen hat eine Milliarde?", o: ["9", "6", "12", "8"], ex: "1.000.000.000 – neun Nullen." }
    ] },
  { id: "m5-rechnen", s: "mathe", g: 5, title: "Rechnen und Rechengesetze", gen: true,
    learn: [
      { t: "Reihenfolge", b: "<b>Klammern zuerst</b>, dann <b>Punkt vor Strich</b> (· und : vor + und −), sonst von links nach rechts." },
      { t: "Vertauschen und Verbinden", b: "Bei + und · darfst du Zahlen vertauschen und beliebig zusammenfassen: 4 · 37 · 25 = (4 · 25) · 37 = 3.700." },
      { t: "Verteilungsgesetz", b: "a · (b + c) = a · b + a · c. Beispiel: 7 · 12 = 7 · 10 + 7 · 2 = 84." },
      { t: "Fachbegriffe", b: "Summe (+), Differenz (−), Produkt (·), Quotient (:)." }
    ],
    qs: [
      { q: "Wie heißt das Ergebnis einer Multiplikation?", o: ["Produkt", "Summe", "Differenz", "Quotient"], ex: "Multiplikation → Produkt, Division → Quotient, Addition → Summe, Subtraktion → Differenz." },
      { q: "Wie heißt das Ergebnis einer Division?", o: ["Quotient", "Produkt", "Summe", "Differenz"], ex: "a : b – das Ergebnis heißt Quotient." },
      { q: "Durch welche Zahl darf man nicht teilen?", o: ["0", "1", "10", "100"], ex: "Division durch 0 ist nicht erlaubt." }
    ] },
  { id: "m5-groessen", s: "mathe", g: 5, title: "Größen und Einheiten", gen: true,
    learn: [
      { t: "Längen", b: "1 km = 1.000 m · 1 m = 10 dm · 1 dm = 10 cm · 1 cm = 10 mm" },
      { t: "Massen", b: "1 t = 1.000 kg · 1 kg = 1.000 g · 1 g = 1.000 mg" },
      { t: "Zeit und Geld", b: "1 Tag = 24 h · 1 h = 60 min · 1 min = 60 s · 1 € = 100 ct" },
      { t: "Umrechnen", b: "Von der <b>größeren</b> in die <b>kleinere</b> Einheit: <b>multiplizieren</b>. Von der kleineren in die größere: <b>dividieren</b>." }
    ],
    qs: [
      { q: "Welche Einheit ist am größten?", o: ["Kilometer", "Meter", "Dezimeter", "Zentimeter"], ex: "1 km = 1.000 m = 10.000 dm = 100.000 cm." },
      { q: "Was bedeutet die Vorsilbe „Kilo“?", o: ["1.000", "100", "10", "1.000.000"], ex: "Kilo = tausend: 1 kg = 1.000 g, 1 km = 1.000 m." }
    ] },
  { id: "m5-geometrie", s: "mathe", g: 5, title: "Rechteck und Quadrat", gen: true,
    learn: [
      { t: "Umfang", b: "Der Umfang ist die Länge des Randes. Rechteck: <b>u = 2 · (a + b)</b>, Quadrat: <b>u = 4 · a</b>." },
      { t: "Flächeninhalt", b: "Rechteck: <b>A = a · b</b>, Quadrat: <b>A = a · a</b>. Einheiten: mm², cm², dm², m². Umrechnungszahl ist <b>100</b>: 1 dm² = 100 cm²." },
      { t: "Geraden", b: "<b>Parallele</b> Geraden schneiden sich nie. <b>Senkrechte</b> Geraden schneiden sich im rechten Winkel (90°)." }
    ],
    qs: [
      { q: "Wie viele cm² sind 1 dm²?", o: ["100", "10", "1.000", "60"], ex: "Bei Flächeneinheiten ist die Umrechnungszahl 100: 1 dm² = 10 cm · 10 cm = 100 cm²." },
      { q: "Was gilt für parallele Geraden?", o: ["Sie schneiden sich nie.", "Sie schneiden sich im rechten Winkel.", "Sie schneiden sich genau zweimal.", "Sie sind immer gleich lang."], ex: "Parallele Geraden haben überall den gleichen Abstand und schneiden sich nie." },
      { q: "In welcher Einheit gibt man einen Flächeninhalt an?", o: ["cm²", "cm", "cm³", "kg"], ex: "Flächen misst man in Quadrat-Einheiten wie cm² oder m²." }
    ] },
  { id: "m6-brueche", s: "mathe", g: 6, title: "Brüche", gen: true,
    learn: [
      { t: "Zähler und Nenner", b: "Bei <b>3/4</b> ist 3 der <b>Zähler</b> und 4 der <b>Nenner</b>. Der Nenner sagt, in wie viele gleiche Teile das Ganze geteilt wird." },
      { t: "Kürzen und Erweitern", b: "<b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl teilen: 6/8 = 3/4.<br><b>Erweitern:</b> Zähler und Nenner mit derselben Zahl malnehmen: 3/4 = 9/12. Der Wert bleibt gleich." },
      { t: "Addieren", b: "Gleiche Nenner: Zähler addieren, Nenner bleibt. Verschiedene Nenner: erst auf den <b>Hauptnenner</b> (kgV der Nenner) bringen." },
      { t: "Eingabe in dieser App", b: "Brüche gibst du mit Schrägstrich ein: <b>3/4</b>." }
    ],
    qs: [
      { q: "Bei 5/8 – welche Zahl ist der Nenner?", o: ["8", "5", "13", "3"], ex: "Der Nenner steht unten: 8." },
      { q: "Welcher Bruch ist gleich 1/2?", o: ["4/8", "2/3", "3/5", "1/4"], ex: "4/8 lässt sich mit 4 kürzen: 4/8 = 1/2." }
    ] },
  { id: "m6-dezimal", s: "mathe", g: 6, title: "Dezimalbrüche", gen: true,
    learn: [
      { t: "Stellen nach dem Komma", b: "Nach dem Komma folgen <b>Zehntel, Hundertstel, Tausendstel</b>. 0,25 = 25/100 = 1/4." },
      { t: "Vergleichen", b: "Hänge Nullen an, bis beide Zahlen gleich viele Nachkommastellen haben: 0,7 = 0,70 > 0,65." },
      { t: "Mal 10, 100, 1000", b: "Mal 10/100/1000: Komma um 1/2/3 Stellen nach <b>rechts</b>. Geteilt durch 10/100/1000: nach <b>links</b>." },
      { t: "Eingabe in dieser App", b: "Dezimalzahlen gibst du mit <b>Komma</b> ein, z. B. 0,75." }
    ],
    qs: [
      { q: "Welcher Bruch entspricht 0,5?", o: ["1/2", "1/5", "5/100", "2/5"], ex: "0,5 = 5/10 = 1/2." },
      { q: "Wie liest man die 3 in 0,73?", o: ["3 Hundertstel", "3 Zehntel", "3 Tausendstel", "3 Einer"], ex: "Die zweite Stelle nach dem Komma sind die Hundertstel." }
    ] },
  { id: "m6-teiler", s: "mathe", g: 6, title: "Teiler und Vielfache", gen: true,
    learn: [
      { t: "Teilbarkeitsregeln", b: "Durch <b>2</b>: letzte Ziffer gerade. Durch <b>5</b>: letzte Ziffer 0 oder 5. Durch <b>10</b>: letzte Ziffer 0. Durch <b>3</b> bzw. <b>9</b>: Quersumme durch 3 bzw. 9 teilbar." },
      { t: "Primzahlen", b: "Eine Primzahl hat genau zwei Teiler: 1 und sich selbst. 2, 3, 5, 7, 11, 13, 17, 19, 23 … Die 1 ist keine Primzahl." },
      { t: "ggT und kgV", b: "<b>ggT</b>: größter gemeinsamer Teiler (zum Kürzen). <b>kgV</b>: kleinstes gemeinsames Vielfaches (für den Hauptnenner)." }
    ],
    qs: [
      { q: "Ist 1 eine Primzahl?", o: ["Nein", "Ja"], ex: "Eine Primzahl hat genau zwei verschiedene Teiler. Die 1 hat nur einen." },
      { q: "Welche ist die kleinste Primzahl?", o: ["2", "1", "3", "0"], ex: "2 ist die kleinste und einzige gerade Primzahl." },
      { q: "Welche Zahl ist durch 5 teilbar?", o: ["4.385", "4.382", "4.388", "4.391"], ex: "Eine Zahl ist durch 5 teilbar, wenn ihre letzte Ziffer 0 oder 5 ist." }
    ] },
  { id: "m6-koerper", s: "mathe", g: 6, title: "Quader und Würfel", gen: true,
    learn: [
      { t: "Volumen", b: "Quader: <b>V = a · b · c</b>. Würfel: <b>V = a · a · a</b>. Einheiten: mm³, cm³, dm³, m³. Umrechnungszahl ist <b>1000</b>." },
      { t: "Oberfläche", b: "Quader: <b>O = 2 · (a·b + a·c + b·c)</b>. Würfel: <b>O = 6 · a · a</b>." },
      { t: "Liter", b: "<b>1 dm³ = 1 l</b>, 1 l = 1.000 ml, 1 cm³ = 1 ml." },
      { t: "Eigenschaften", b: "Quader und Würfel haben <b>8 Ecken, 12 Kanten und 6 Flächen</b>." }
    ],
    qs: [
      { q: "Wie viele Kanten hat ein Würfel?", o: ["12", "8", "6", "24"], ex: "Ein Würfel hat 8 Ecken, 12 Kanten und 6 Flächen." },
      { q: "Wie viele Ecken hat ein Quader?", o: ["8", "6", "12", "4"], ex: "Ein Quader hat 8 Ecken." }
    ] },
  { id: "m6-winkel", s: "mathe", g: 6, title: "Winkel", gen: true,
    learn: [
      { t: "Winkelarten", b: "<b>spitz</b> &lt; 90° · <b>recht</b> = 90° · <b>stumpf</b> zwischen 90° und 180° · <b>gestreckt</b> = 180° · <b>überstumpf</b> zwischen 180° und 360° · <b>Vollwinkel</b> = 360°" },
      { t: "Nebenwinkel und Scheitelwinkel", b: "Nebenwinkel ergänzen sich zu <b>180°</b>. Scheitelwinkel liegen sich gegenüber und sind <b>gleich groß</b>." },
      { t: "Dreieck", b: "Die drei Innenwinkel eines Dreiecks ergeben zusammen immer <b>180°</b>." },
      { t: "Messen", b: "Winkel misst du mit dem Geodreieck. Lege den Nullpunkt auf den Scheitelpunkt und die Null-Linie auf einen Schenkel." }
    ],
    qs: [
      { q: "Womit misst man in der Schule Winkel?", o: ["Geodreieck", "Zirkel", "Waage", "Thermometer"], ex: "Auf dem Geodreieck ist eine Winkelskala von 0° bis 180°." },
      { q: "Wie groß ist ein rechter Winkel?", o: ["90°", "180°", "45°", "360°"], ex: "Ein rechter Winkel misst genau 90°." }
    ] },

  /* ================= BIOLOGIE ================= */
  { id: "b5-leben", s: "bio", g: 5, title: "Kennzeichen des Lebendigen",
    learn: [
      { t: "Kennzeichen", b: "Lebewesen zeigen <b>alle</b> diese Merkmale: Bewegung, Stoffwechsel (Nahrung aufnehmen und umwandeln), Wachstum und Entwicklung, Fortpflanzung, Reizbarkeit. Sie bestehen aus Zellen." },
      { t: "Die Zelle", b: "Die Zelle ist die <b>kleinste Baueinheit</b> aller Lebewesen. Tier- und Pflanzenzellen haben Zellkern, Zellplasma und Zellmembran." },
      { t: "Nur in Pflanzenzellen", b: "<b>Zellwand</b> (Stabilität), <b>Chloroplasten</b> (Blattgrün für die Fotosynthese) und eine große <b>Vakuole</b> (Zellsaft)." },
      { t: "Mikroskop", b: "Man blickt durch das <b>Okular</b>, das <b>Objektiv</b> sitzt nahe am Objekt. Vergrößerung = Okular-Vergrößerung · Objektiv-Vergrößerung." }
    ],
    qs: [
      { q: "Welches ist KEIN Kennzeichen des Lebendigen?", o: ["eine bunte Farbe", "Stoffwechsel", "Fortpflanzung", "Reizbarkeit"], ex: "Farbe ist kein Kennzeichen. Lebewesen zeigen Bewegung, Stoffwechsel, Wachstum, Fortpflanzung und Reizbarkeit." },
      { q: "Ein Kristall wächst. Ist er deshalb ein Lebewesen?", o: ["Nein, ihm fehlen andere Kennzeichen wie Stoffwechsel.", "Ja, denn er wächst.", "Ja, denn er ist hart.", "Nur, wenn er glänzt."], ex: "Ein Lebewesen muss alle Kennzeichen zeigen, nicht nur eines." },
      { q: "Was ist die kleinste Baueinheit aller Lebewesen?", o: ["die Zelle", "das Organ", "das Atom", "der Muskel"], ex: "Alle Lebewesen bestehen aus einer oder vielen Zellen." },
      { q: "Was gibt es nur in Pflanzenzellen?", o: ["Chloroplasten", "Zellkern", "Zellmembran", "Zellplasma"], ex: "Chloroplasten enthalten Blattgrün. Zellkern, Zellmembran und Zellplasma haben auch Tierzellen." },
      { q: "Okular 10-fach, Objektiv 40-fach. Wie stark ist die Gesamtvergrößerung?", o: ["400-fach", "50-fach", "4-fach", "4.000-fach"], ex: "Gesamtvergrößerung = 10 · 40 = 400." },
      { q: "Was steuert alle Vorgänge in der Zelle?", o: ["der Zellkern", "die Zellwand", "die Vakuole", "das Zellplasma"], ex: "Der Zellkern ist die Steuerzentrale der Zelle." },
      { q: "Eine Pflanze wächst zum Licht. Welches Kennzeichen zeigt sie?", o: ["Reizbarkeit", "Fortpflanzung", "Stoffwechsel", "keine"], ex: "Sie reagiert auf den Reiz Licht – das ist Reizbarkeit." }
    ] },
  { id: "b5-pflanzen", s: "bio", g: 5, title: "Samenpflanzen",
    learn: [
      { t: "Grundorgane", b: "<b>Wurzel</b> (Halt, Aufnahme von Wasser und Mineralstoffen), <b>Sprossachse</b> (Stängel, Transport), <b>Blatt</b> (Fotosynthese), dazu die <b>Blüte</b> zur Fortpflanzung." },
      { t: "Bau der Blüte", b: "Von außen nach innen: Kelchblätter, Kronblätter, <b>Staubblätter</b> (männlich, bilden Pollen), <b>Fruchtblatt/Stempel</b> (weiblich: Narbe, Griffel, Fruchtknoten)." },
      { t: "Bestäubung und Befruchtung", b: "<b>Bestäubung:</b> Pollen gelangt auf die Narbe (durch Insekten oder Wind). <b>Befruchtung:</b> Pollenschlauch wächst zur Eizelle, sie verschmilzt mit der Spermazelle. Daraus entstehen Samen und Frucht." },
      { t: "Fotosynthese", b: "Mit Lichtenergie stellen Pflanzen aus <b>Kohlenstoffdioxid und Wasser</b> Traubenzucker her. Dabei geben sie <b>Sauerstoff</b> ab." }
    ],
    qs: [
      { q: "Welcher Teil der Blüte ist männlich?", o: ["Staubblatt", "Fruchtknoten", "Narbe", "Kelchblatt"], ex: "Staubblätter bilden den Pollen – sie sind die männlichen Blütenteile." },
      { q: "Wie heißt die Übertragung von Pollen auf die Narbe?", o: ["Bestäubung", "Befruchtung", "Keimung", "Fotosynthese"], ex: "Erst Bestäubung (Pollen auf Narbe), dann Befruchtung (Verschmelzen der Zellen)." },
      { q: "Welches Gas nehmen Pflanzen für die Fotosynthese aus der Luft auf?", o: ["Kohlenstoffdioxid", "Sauerstoff", "Stickstoff", "Wasserstoff"], ex: "Kohlenstoffdioxid + Wasser → (Licht) → Traubenzucker + Sauerstoff." },
      { q: "Welches Gas geben Pflanzen bei der Fotosynthese ab?", o: ["Sauerstoff", "Kohlenstoffdioxid", "Helium", "Stickstoff"], ex: "Den Sauerstoff atmen Menschen und Tiere." },
      { q: "Welche Aufgabe hat die Wurzel?", o: ["Halt geben und Wasser aufnehmen", "Pollen bilden", "Insekten anlocken", "Samen verbreiten"], ex: "Die Wurzel verankert die Pflanze und nimmt Wasser mit Mineralstoffen auf." },
      { q: "Wie werden die Früchte des Löwenzahns verbreitet?", o: ["durch den Wind", "durch Ameisen", "durch Wasser", "gar nicht"], ex: "Die Früchte haben einen Schirm (Pappus) und fliegen mit dem Wind." },
      { q: "Wo entwickelt sich nach der Befruchtung der Samen?", o: ["im Fruchtknoten", "im Staubblatt", "im Kelchblatt", "in der Wurzel"], ex: "Aus der Samenanlage im Fruchtknoten wird der Samen, aus dem Fruchtknoten die Frucht." },
      { q: "Wofür braucht die Pflanze ihre bunten Kronblätter?", o: ["um Insekten anzulocken", "für die Wasseraufnahme", "zum Festhalten im Boden", "um Pollen zu bilden"], ex: "Farbe und Duft locken Insekten zur Bestäubung an." }
    ] },
  { id: "b5-wirbeltiere", s: "bio", g: 5, title: "Wirbeltiere",
    learn: [
      { t: "Fünf Klassen", b: "<b>Fische, Amphibien (Lurche), Reptilien (Kriechtiere), Vögel, Säugetiere</b>. Alle haben eine Wirbelsäule." },
      { t: "Fische und Amphibien", b: "<b>Fische:</b> Kiemen, Schuppen, wechselwarm. <b>Amphibien:</b> feuchte Haut, Larven (Kaulquappen) atmen mit Kiemen, die Tiere später mit Lungen. Die Umwandlung heißt <b>Metamorphose</b>." },
      { t: "Reptilien und Vögel", b: "<b>Reptilien:</b> trockene Haut mit Hornschuppen, Eier an Land, wechselwarm. <b>Vögel:</b> Federn, hohle Knochen, Eier mit Kalkschale, gleichwarm." },
      { t: "Säugetiere", b: "Haare oder Fell, gleichwarm, Lungenatmung. Die Jungen werden mit <b>Milch gesäugt</b>. Auch Wale und Fledermäuse sind Säugetiere." }
    ],
    qs: [
      { q: "Welches Tier ist ein Säugetier?", o: ["Wal", "Hai", "Pinguin", "Krokodil"], ex: "Wale atmen mit Lungen und säugen ihre Jungen." },
      { q: "Zu welcher Klasse gehört die Fledermaus?", o: ["Säugetiere", "Vögel", "Reptilien", "Amphibien"], ex: "Fledermäuse haben Fell und säugen ihre Jungen." },
      { q: "Womit atmen Kaulquappen?", o: ["mit Kiemen", "mit Lungen", "nur durch die Haut", "mit Tracheen"], ex: "Kaulquappen leben im Wasser und atmen mit Kiemen." },
      { q: "Wie heißt die Umwandlung von der Kaulquappe zum Frosch?", o: ["Metamorphose", "Fotosynthese", "Bestäubung", "Häutung"], ex: "Bei der Metamorphose verändert sich der Körperbau stark." },
      { q: "Welche Wirbeltiere sind gleichwarm?", o: ["Vögel und Säugetiere", "Fische und Reptilien", "Amphibien und Fische", "alle Wirbeltiere"], ex: "Vögel und Säugetiere halten ihre Körpertemperatur gleich." },
      { q: "Was haben alle Wirbeltiere gemeinsam?", o: ["eine Wirbelsäule", "Federn", "Kiemen", "Fell"], ex: "Die Wirbelsäule gibt der Gruppe ihren Namen." },
      { q: "Zu welcher Klasse gehört die Zauneidechse?", o: ["Reptilien", "Amphibien", "Säugetiere", "Fische"], ex: "Eidechsen haben trockene Haut mit Hornschuppen." },
      { q: "Warum sind die Knochen von Vögeln besonders leicht?", o: ["Sie sind hohl und mit Luft gefüllt.", "Sie bestehen aus Knorpel.", "Vögel haben keine Knochen.", "Sie sind mit Wasser gefüllt."], ex: "Hohle Knochen sparen Gewicht beim Fliegen." },
      { q: "Wie atmen Fische?", o: ["mit Kiemen", "mit Lungen", "mit Tracheen", "gar nicht"], ex: "Kiemen nehmen den im Wasser gelösten Sauerstoff auf." }
    ] },
  { id: "b6-mensch", s: "bio", g: 6, title: "Der menschliche Körper",
    learn: [
      { t: "Skelett und Gelenke", b: "Ein Erwachsener hat etwa <b>206 Knochen</b>. Der längste ist der Oberschenkelknochen. Gelenke: <b>Kugelgelenk</b> (Schulter, Hüfte), <b>Scharniergelenk</b> (Knie, Ellenbogen)." },
      { t: "Muskeln", b: "Muskeln können sich nur zusammenziehen. Darum arbeiten sie paarweise als <b>Gegenspieler</b>: Der Bizeps beugt den Arm, der Trizeps streckt ihn." },
      { t: "Verdauung", b: "Mund → Speiseröhre → Magen → <b>Dünndarm</b> (Nährstoffe gehen ins Blut) → Dickdarm (Wasser wird entzogen). Kohlenhydrate und Fette liefern Energie, Eiweiße sind Baustoffe." },
      { t: "Atmung und Kreislauf", b: "In den <b>Lungenbläschen</b> gelangt Sauerstoff ins Blut, Kohlenstoffdioxid hinaus. Das <b>Herz</b> pumpt das Blut durch den Körper." }
    ],
    qs: [
      { q: "Wie viele Knochen hat ein erwachsener Mensch etwa?", o: ["206", "106", "306", "56"], ex: "Etwa 206 Knochen. Babys haben mehr, einige wachsen später zusammen." },
      { q: "Welcher ist der längste Knochen des Menschen?", o: ["Oberschenkelknochen", "Oberarmknochen", "Schienbein", "Wirbelsäule"], ex: "Der Oberschenkelknochen ist der längste und kräftigste Knochen." },
      { q: "Wie nennt man Muskeln, die gegensätzlich arbeiten?", o: ["Gegenspieler", "Partner", "Zwillinge", "Beuger"], ex: "Bizeps (Beuger) und Trizeps (Strecker) sind Gegenspieler." },
      { q: "Wo findet in der Lunge der Gasaustausch statt?", o: ["in den Lungenbläschen", "in der Luftröhre", "im Kehlkopf", "in der Nase"], ex: "Millionen Lungenbläschen bieten eine riesige Oberfläche für den Gasaustausch." },
      { q: "Wo werden die meisten Nährstoffe ins Blut aufgenommen?", o: ["im Dünndarm", "im Magen", "in der Speiseröhre", "im Mund"], ex: "Die Dünndarmzotten vergrößern die Oberfläche." },
      { q: "Welche Nährstoffe sind vor allem Energielieferanten?", o: ["Kohlenhydrate und Fette", "Vitamine", "Mineralstoffe", "Wasser"], ex: "Kohlenhydrate und Fette liefern Energie. Eiweiße sind vor allem Baustoffe." },
      { q: "Welche Art von Gelenk ist das Kniegelenk?", o: ["Scharniergelenk", "Kugelgelenk", "Sattelgelenk", "gar kein Gelenk"], ex: "Das Knie bewegt sich wie ein Türscharnier in eine Richtung." },
      { q: "Welches Organ pumpt das Blut durch den Körper?", o: ["das Herz", "die Lunge", "die Leber", "der Magen"], ex: "Das Herz ist ein Hohlmuskel und arbeitet wie eine Pumpe." },
      { q: "Wo beginnt die Verdauung?", o: ["im Mund", "im Magen", "im Dünndarm", "im Dickdarm"], ex: "Zähne zerkleinern die Nahrung, der Speichel beginnt mit der Verdauung von Stärke." }
    ] },
  { id: "b6-wirbellose", s: "bio", g: 6, title: "Insekten und Wirbellose",
    learn: [
      { t: "Bau der Insekten", b: "<b>3 Körperabschnitte</b> (Kopf, Brust, Hinterleib), <b>6 Beine</b>, oft Flügel, <b>Facettenaugen</b>. Außenskelett aus <b>Chitin</b>. Sie atmen durch <b>Tracheen</b>." },
      { t: "Entwicklung", b: "<b>Vollständige Metamorphose:</b> Ei → Larve → Puppe → fertiges Insekt (Schmetterling, Käfer, Biene). <b>Unvollständig</b> (ohne Puppe): Heuschrecke." },
      { t: "Spinnen sind keine Insekten", b: "Spinnen haben <b>8 Beine</b> und 2 Körperabschnitte." },
      { t: "Honigbienen", b: "Ein Bienenvolk hat eine <b>Königin</b>, viele <b>Arbeiterinnen</b> und im Sommer <b>Drohnen</b> (Männchen)." }
    ],
    qs: [
      { q: "Wie viele Beine haben Insekten?", o: ["6", "8", "4", "10"], ex: "Alle Insekten haben 6 Beine, sie sitzen an der Brust." },
      { q: "Warum ist eine Spinne kein Insekt?", o: ["Sie hat 8 Beine.", "Sie kann nicht fliegen.", "Sie ist zu groß.", "Sie lebt im Haus."], ex: "Spinnen haben 8 Beine und nur 2 Körperabschnitte." },
      { q: "Was ist die richtige Reihenfolge beim Schmetterling?", o: ["Ei – Raupe – Puppe – Falter", "Ei – Puppe – Raupe – Falter", "Raupe – Ei – Puppe – Falter", "Puppe – Ei – Raupe – Falter"], ex: "Vollständige Metamorphose: Ei, Larve (Raupe), Puppe, Falter." },
      { q: "Womit atmen Insekten?", o: ["mit Tracheen", "mit Lungen", "mit Kiemen", "mit dem Mund"], ex: "Tracheen sind feine Luftröhrchen, die durch den ganzen Körper führen." },
      { q: "Wie heißen die männlichen Honigbienen?", o: ["Drohnen", "Arbeiterinnen", "Königinnen", "Larven"], ex: "Drohnen sind die Männchen. Die Arbeiterinnen sind weiblich." },
      { q: "Wie atmet der Regenwurm?", o: ["über seine feuchte Haut", "mit Lungen", "mit Kiemen", "mit Tracheen"], ex: "Der Regenwurm atmet über die Haut, die dafür feucht sein muss." },
      { q: "Woraus besteht ein Facettenauge?", o: ["aus vielen Einzelaugen", "aus einer großen Linse", "aus Chitinplatten", "aus Haaren"], ex: "Jedes Einzelauge liefert einen Bildpunkt – zusammen ergibt sich ein Mosaikbild." },
      { q: "Woraus besteht das Außenskelett der Insekten?", o: ["Chitin", "Knochen", "Kalk", "Holz"], ex: "Chitin ist fest und leicht. Beim Wachsen müssen sich Insektenlarven häuten." }
    ] },
  { id: "b6-oekologie", s: "bio", g: 6, title: "Lebensraum Wald",
    learn: [
      { t: "Stockwerke des Waldes", b: "Von unten nach oben: (Wurzelschicht), <b>Moosschicht, Krautschicht, Strauchschicht, Baumschicht</b>." },
      { t: "Erzeuger, Verbraucher, Zersetzer", b: "<b>Produzenten:</b> grüne Pflanzen. <b>Konsumenten:</b> Tiere, die Pflanzen oder andere Tiere fressen. <b>Destruenten:</b> Pilze, Bakterien und Bodentiere zersetzen tote Reste zu Mineralstoffen." },
      { t: "Nahrungskette", b: "Beispiel: Blatt → Raupe → Meise → Habicht. Viele verknüpfte Ketten bilden ein <b>Nahrungsnetz</b>." }
    ],
    qs: [
      { q: "Wer sind im Wald die Produzenten?", o: ["grüne Pflanzen", "Pilze", "Füchse", "Regenwürmer"], ex: "Grüne Pflanzen stellen durch Fotosynthese Nährstoffe her." },
      { q: "Welche Nahrungskette ist richtig?", o: ["Blatt → Raupe → Meise → Habicht", "Habicht → Meise → Raupe → Blatt", "Raupe → Blatt → Habicht → Meise", "Meise → Blatt → Raupe → Habicht"], ex: "Der Pfeil zeigt: „wird gefressen von“." },
      { q: "Was tun Destruenten?", o: ["Sie zersetzen tote Pflanzen und Tiere.", "Sie betreiben Fotosynthese.", "Sie jagen Pflanzenfresser.", "Sie bestäuben Blüten."], ex: "Pilze und Bakterien machen aus toten Resten wieder Mineralstoffe für Pflanzen." },
      { q: "Welche Schicht liegt direkt über dem Boden?", o: ["Moosschicht", "Krautschicht", "Strauchschicht", "Baumschicht"], ex: "Über der Wurzelschicht folgen Moos-, Kraut-, Strauch- und Baumschicht." },
      { q: "In welchem Stockwerk wächst ein Haselstrauch?", o: ["Strauchschicht", "Moosschicht", "Krautschicht", "Baumschicht"], ex: "Sträucher wie die Hasel werden etwa 1 bis 5 m hoch." },
      { q: "Ein Fuchs frisst eine Maus. Der Fuchs ist ein …", o: ["Konsument", "Produzent", "Destruent", "Parasit"], ex: "Tiere, die sich von anderen Lebewesen ernähren, sind Konsumenten." }
    ] },

  /* ================= GESCHICHTE ================= */
  { id: "g5-zeit", s: "geschichte", g: 5, title: "Geschichte und Zeit", gen: true,
    learn: [
      { t: "Quellen", b: "Woher wir etwas über früher wissen: <b>Sachquellen</b> (Werkzeuge, Münzen, Gebäude), <b>Schriftquellen</b> (Briefe, Urkunden, Tagebücher), <b>Bildquellen</b> (Gemälde, Fotos), <b>mündliche Quellen</b> (Erzählungen von Zeitzeugen)." },
      { t: "Zeitrechnung", b: "Wir zählen ab Christi Geburt: <b>v. Chr.</b> = vor Christi Geburt, <b>n. Chr.</b> = nach Christi Geburt. Ein Jahr 0 gibt es nicht. Vor Christus wird rückwärts gezählt: 500 v. Chr. liegt vor 300 v. Chr." },
      { t: "Jahrhunderte", b: "Das 1. Jahrhundert umfasst die Jahre 1 bis 100. Das Jahr 1492 gehört also zum <b>15. Jahrhundert</b>." },
      { t: "Archäologie", b: "<b>Archäologen</b> suchen und erforschen Funde aus dem Boden." }
    ],
    qs: [
      { q: "Eine alte Münze ist eine …", o: ["Sachquelle", "Schriftquelle", "Bildquelle", "mündliche Quelle"], ex: "Gegenstände sind Sachquellen." },
      { q: "Ein Tagebuch aus dem Jahr 1850 ist eine …", o: ["Schriftquelle", "Sachquelle", "Bildquelle", "mündliche Quelle"], ex: "Geschriebene Texte sind Schriftquellen." },
      { q: "Wer erforscht Funde aus dem Boden?", o: ["Archäologen", "Astronomen", "Geologen", "Biologen"], ex: "Archäologen graben und untersuchen Spuren früherer Menschen." },
      { q: "Was ist älter?", o: ["500 v. Chr.", "300 v. Chr.", "100 n. Chr.", "1 n. Chr."], ex: "Vor Christus wird rückwärts gezählt – 500 v. Chr. liegt am weitesten zurück." },
      { q: "Wofür steht „v. Chr.“?", o: ["vor Christi Geburt", "von Christus", "vor Chronik", "viel Christentum"], ex: "v. Chr. bedeutet „vor Christi Geburt“." }
    ] },
  { id: "g5-urzeit", s: "geschichte", g: 5, title: "Ur- und Frühgeschichte",
    learn: [
      { t: "Altsteinzeit", b: "Menschen lebten als <b>Jäger und Sammler</b> und zogen umher (Nomaden). Werkzeuge aus Stein, z. B. der <b>Faustkeil</b>. Sie nutzten das Feuer und malten Tiere an Höhlenwände." },
      { t: "Jungsteinzeit", b: "Die Menschen wurden <b>sesshaft</b>: Sie betrieben <b>Ackerbau und Viehzucht</b>, bauten Häuser und stellten Tongefäße her. Man nennt diesen Wandel die Neolithische Revolution." },
      { t: "Metallzeit", b: "<b>Bronze</b> ist eine Mischung aus <b>Kupfer und Zinn</b>. Später lernten die Menschen, Eisen zu verarbeiten. Ein berühmter Fund aus der Bronzezeit ist die <b>Himmelsscheibe von Nebra</b> (Sachsen-Anhalt)." },
      { t: "Ötzi", b: "Eine über 5.000 Jahre alte Gletschermumie, 1991 in den <b>Ötztaler Alpen</b> gefunden. Er trug unter anderem ein Kupferbeil bei sich." }
    ],
    qs: [
      { q: "Wie lebten die Menschen in der Altsteinzeit?", o: ["als Jäger und Sammler", "als Bauern in Dörfern", "in großen Städten", "als Händler auf Schiffen"], ex: "Sie folgten den Tierherden und sammelten Früchte, Wurzeln und Nüsse." },
      { q: "Was kennzeichnet die Jungsteinzeit?", o: ["Sesshaftigkeit, Ackerbau und Viehzucht", "die Erfindung der Schrift", "Werkzeuge aus Eisen", "Leben als Nomaden"], ex: "In der Jungsteinzeit begannen die Menschen, Felder anzulegen und Tiere zu halten." },
      { q: "Woraus besteht Bronze?", o: ["Kupfer und Zinn", "Eisen und Kohle", "Gold und Silber", "Stein und Ton"], ex: "Bronze ist eine Legierung aus Kupfer und Zinn." },
      { q: "Wo wurde Ötzi gefunden?", o: ["in den Ötztaler Alpen", "in Ägypten", "an der Ostsee", "im Erzgebirge"], ex: "Wanderer fanden ihn 1991 im Gletschereis an der Grenze zwischen Österreich und Italien." },
      { q: "Welches Werkzeug war typisch für die Altsteinzeit?", o: ["Faustkeil", "Pflug", "Eisenschwert", "Töpferscheibe"], ex: "Der Faustkeil war ein Allzweckwerkzeug aus Feuerstein." },
      { q: "In welchem heutigen Bundesland wurde die Himmelsscheibe von Nebra gefunden?", o: ["Sachsen-Anhalt", "Sachsen", "Bayern", "Thüringen"], ex: "Sie wurde auf dem Mittelberg bei Nebra in Sachsen-Anhalt gefunden." },
      { q: "Was zeigen die meisten Höhlenmalereien?", o: ["Tiere", "Städte", "Schiffe", "Schrift"], ex: "Oft sind Pferde, Wisente und Mammuts zu sehen." }
    ] },
  { id: "g5-aegypten", s: "geschichte", g: 5, title: "Das alte Ägypten",
    learn: [
      { t: "Geschenk des Nils", b: "Jedes Jahr trat der <b>Nil</b> über die Ufer und hinterließ <b>fruchtbaren Schlamm</b>. Nur deshalb konnte in der Wüste Landwirtschaft betrieben werden." },
      { t: "Pharao und Gesellschaft", b: "An der Spitze stand der <b>Pharao</b>, der als Gottkönig verehrt wurde. Darunter: Beamte und Priester, Schreiber, Handwerker, Bauern und Sklaven." },
      { t: "Pyramiden und Mumien", b: "Die Pyramiden waren Grabmäler der Pharaonen. Die größte ist die <b>Cheops-Pyramide</b> in Gizeh. Die Ägypter glaubten an ein Leben nach dem Tod und <b>mumifizierten</b> ihre Toten." },
      { t: "Hieroglyphen", b: "Die ägyptische Bilderschrift. Sie wurde 1822 von <b>Jean-François Champollion</b> mit Hilfe des Steins von Rosette entziffert. Man schrieb auf <b>Papyrus</b>." }
    ],
    qs: [
      { q: "Welcher Fluss war die Lebensader Ägyptens?", o: ["der Nil", "der Euphrat", "der Tigris", "der Jordan"], ex: "Ägypten wird oft „Geschenk des Nils“ genannt." },
      { q: "Warum war die jährliche Nilschwemme so wichtig?", o: ["Sie brachte fruchtbaren Schlamm.", "Sie vertrieb Feinde.", "Sie brachte Gold.", "Sie kühlte die Pyramiden."], ex: "Der Schlamm düngte die Felder am Ufer." },
      { q: "Wer entzifferte die Hieroglyphen?", o: ["Champollion", "Napoleon", "Cheops", "Caesar"], ex: "Jean-François Champollion gelang dies 1822 mit dem Stein von Rosette." },
      { q: "Welche ist die größte Pyramide?", o: ["die Cheops-Pyramide", "die Stufenpyramide des Djoser", "die Mykerinos-Pyramide", "die Pyramide von Rom"], ex: "Die Cheops-Pyramide in Gizeh war ursprünglich etwa 146 m hoch." },
      { q: "Wer stand an der Spitze der ägyptischen Gesellschaft?", o: ["der Pharao", "der Hohepriester", "der Schreiber", "der Senat"], ex: "Der Pharao galt als Gottkönig." },
      { q: "Warum wurden Tote mumifiziert?", o: ["Man glaubte an ein Leben nach dem Tod.", "Um Platz zu sparen.", "Weil es Gesetz in Rom war.", "Um sie zu verkaufen."], ex: "Der Körper sollte für das Weiterleben im Jenseits erhalten bleiben." },
      { q: "Worauf schrieben die Ägypter?", o: ["auf Papyrus", "auf Papier aus Holz", "auf Glas", "auf Plastik"], ex: "Papyrus wurde aus den Stängeln der Papyruspflanze hergestellt." }
    ] },
  { id: "g6-griechenland", s: "geschichte", g: 6, title: "Antikes Griechenland",
    learn: [
      { t: "Poleis", b: "Griechenland war kein einheitlicher Staat, sondern bestand aus vielen <b>Stadtstaaten (Polis, Mehrzahl: Poleis)</b>, z. B. Athen und Sparta." },
      { t: "Demokratie in Athen", b: "<b>Demokratie</b> heißt „Herrschaft des Volkes“. In der Volksversammlung entschieden aber nur <b>freie männliche Bürger</b>. Frauen, Fremde und Sklaven waren ausgeschlossen." },
      { t: "Olympische Spiele", b: "Seit <b>776 v. Chr.</b> fanden in Olympia Spiele zu Ehren des Göttervaters <b>Zeus</b> statt." },
      { t: "Götter und Perser", b: "Die Götter wohnten nach dem Glauben auf dem <b>Olymp</b>: Zeus, Hera, Athene, Poseidon … 490 v. Chr. besiegten die Athener die <b>Perser</b> bei Marathon." }
    ],
    qs: [
      { q: "Wie nennt man einen griechischen Stadtstaat?", o: ["Polis", "Pharao", "Forum", "Limes"], ex: "Polis (Mehrzahl: Poleis) bezeichnet den Stadtstaat." },
      { q: "Wer durfte in Athen an der Volksversammlung teilnehmen?", o: ["freie männliche Bürger", "alle Einwohner", "nur Könige", "Frauen und Sklaven"], ex: "Frauen, Fremde (Metöken) und Sklaven durften nicht mitbestimmen." },
      { q: "Zu Ehren welches Gottes fanden die Olympischen Spiele statt?", o: ["Zeus", "Poseidon", "Ares", "Hermes"], ex: "Olympia war ein Heiligtum des Zeus." },
      { q: "Seit wann sind Olympische Spiele überliefert?", o: ["776 v. Chr.", "1896 n. Chr.", "44 v. Chr.", "476 n. Chr."], ex: "776 v. Chr. gilt als Beginn. 1896 fanden die ersten Spiele der Neuzeit statt." },
      { q: "Was bedeutet Demokratie?", o: ["Herrschaft des Volkes", "Herrschaft eines Königs", "Herrschaft der Reichen", "Herrschaft der Priester"], ex: "griechisch: demos = Volk, kratia = Herrschaft." },
      { q: "Welche Göttin war die Schutzgöttin Athens?", o: ["Athene", "Hera", "Aphrodite", "Artemis"], ex: "Athene war Göttin der Weisheit. Ihr Tempel auf der Akropolis ist der Parthenon." },
      { q: "Welcher Stadtstaat war für seine strenge militärische Erziehung bekannt?", o: ["Sparta", "Athen", "Korinth", "Olympia"], ex: "Spartanische Jungen wurden ab 7 Jahren zu Kriegern ausgebildet." },
      { q: "Gegen wen kämpften die Athener 490 v. Chr. bei Marathon?", o: ["gegen die Perser", "gegen die Römer", "gegen die Ägypter", "gegen die Germanen"], ex: "Die Athener siegten über das persische Heer." }
    ] },
  { id: "g6-rom", s: "geschichte", g: 6, title: "Das Römische Reich",
    learn: [
      { t: "Gründungssage", b: "Der Sage nach gründeten die Zwillinge <b>Romulus und Remus</b> die Stadt <b>753 v. Chr.</b> Eine Wölfin soll sie gesäugt haben." },
      { t: "Republik", b: "Nach der Königszeit wurde Rom eine Republik. Jedes Jahr wurden <b>zwei Konsuln</b> gewählt, der <b>Senat</b> beriet sie. <b>Caesar</b> wurde 44 v. Chr. ermordet." },
      { t: "Kaiserzeit", b: "<b>Augustus</b> war der erste römische Kaiser. Die Römer bauten Straßen, <b>Aquädukte</b> (Wasserleitungen) und an der Grenze zu Germanien den <b>Limes</b>." },
      { t: "Römer und Germanen", b: "9 n. Chr. besiegte der Germane <b>Arminius</b> römische Legionen in der Varusschlacht. 476 n. Chr. endete das <b>Weströmische Reich</b>." }
    ],
    qs: [
      { q: "Wann wurde Rom der Sage nach gegründet?", o: ["753 v. Chr.", "776 v. Chr.", "44 v. Chr.", "476 n. Chr."], ex: "Merkspruch: „Sieben – fünf – drei, Rom kroch aus dem Ei.“" },
      { q: "Wie hießen die Zwillinge aus der Gründungssage Roms?", o: ["Romulus und Remus", "Castor und Pollux", "Caesar und Augustus", "Zeus und Hera"], ex: "Romulus gab der Stadt ihren Namen." },
      { q: "Wie viele Konsuln regierten in der Republik gleichzeitig?", o: ["zwei", "einer", "drei", "zehn"], ex: "Zwei Konsuln kontrollierten sich gegenseitig." },
      { q: "Wer war der erste römische Kaiser?", o: ["Augustus", "Caesar", "Nero", "Romulus"], ex: "Augustus regierte ab 27 v. Chr. Caesar war nie Kaiser." },
      { q: "Was war der Limes?", o: ["ein Grenzwall", "ein Tempel", "ein Theater", "ein Schiff"], ex: "Der Limes schützte die Grenze zu Germanien mit Wällen, Palisaden und Wachtürmen." },
      { q: "Was ist ein Aquädukt?", o: ["eine Wasserleitung", "eine Straße", "eine Arena", "ein Markt"], ex: "Aquädukte leiteten Wasser über weite Strecken in die Städte." },
      { q: "Wer führte die Germanen in der Varusschlacht 9 n. Chr.?", o: ["Arminius", "Varus", "Augustus", "Spartacus"], ex: "Arminius (später auch „Hermann“ genannt) besiegte die Legionen des Varus." },
      { q: "Wann endete das Weströmische Reich?", o: ["476 n. Chr.", "753 v. Chr.", "9 n. Chr.", "1492 n. Chr."], ex: "476 n. Chr. wurde der letzte weströmische Kaiser abgesetzt." },
      { q: "In welchem Jahr wurde Caesar ermordet?", o: ["44 v. Chr.", "44 n. Chr.", "753 v. Chr.", "9 n. Chr."], ex: "An den Iden des März 44 v. Chr." }
    ] },

  /* ================= GEOGRAFIE ================= */
  { id: "geo5-orient", s: "geo", g: 5, title: "Orientierung auf der Erde", gen: true,
    learn: [
      { t: "Kontinente und Ozeane", b: "7 Kontinente: Asien (der größte), Afrika, Nordamerika, Südamerika, Antarktika, Europa, Australien. Größter Ozean: <b>Pazifik</b>, dann Atlantik und Indischer Ozean." },
      { t: "Gradnetz", b: "<b>Breitenkreise</b> verlaufen parallel zum <b>Äquator</b> (0°), der die Erde in Nord- und Südhalbkugel teilt. <b>Längenhalbkreise</b> (Meridiane) verlaufen von Pol zu Pol. Der <b>Nullmeridian</b> verläuft durch Greenwich (London)." },
      { t: "Maßstab", b: "1 : 100.000 heißt: 1 cm auf der Karte sind 100.000 cm = <b>1 km</b> in der Wirklichkeit." },
      { t: "Tag und Jahr", b: "Die Erde dreht sich in 24 Stunden einmal um sich selbst (<b>Tag und Nacht</b>) und braucht etwa ein Jahr für einen Umlauf um die Sonne. Weil die Erdachse geneigt ist, gibt es <b>Jahreszeiten</b>." }
    ],
    qs: [
      { q: "Welcher ist der größte Ozean?", o: ["Pazifik", "Atlantik", "Indischer Ozean", "Arktischer Ozean"], ex: "Der Pazifik ist größer als alle Landflächen der Erde zusammen." },
      { q: "Welcher ist der größte Kontinent?", o: ["Asien", "Afrika", "Europa", "Nordamerika"], ex: "Asien ist der größte Kontinent der Erde." },
      { q: "Wie viele Kontinente gibt es?", o: ["7", "5", "6", "9"], ex: "Asien, Afrika, Nordamerika, Südamerika, Antarktika, Europa, Australien." },
      { q: "Durch welche Stadt verläuft der Nullmeridian?", o: ["London (Greenwich)", "Paris", "Berlin", "Rom"], ex: "Der Nullmeridian führt durch die Sternwarte in Greenwich." },
      { q: "Was teilt die Erde in Nord- und Südhalbkugel?", o: ["der Äquator", "der Nullmeridian", "die Erdachse", "der Polarkreis"], ex: "Der Äquator ist der längste Breitenkreis (0°)." },
      { q: "Welche Himmelsrichtung liegt Nordost gegenüber?", o: ["Südwest", "Südost", "Nordwest", "Süd"], ex: "Gegenüber ist jeweils die entgegengesetzte Richtung: Nord ↔ Süd, Ost ↔ West." },
      { q: "Warum gibt es Tag und Nacht?", o: ["Die Erde dreht sich um sich selbst.", "Die Sonne geht aus.", "Der Mond verdeckt die Sonne.", "Die Erde umkreist den Mond."], ex: "Die Erdrotation dauert etwa 24 Stunden." }
    ] },
  { id: "geo5-deutschland", s: "geo", g: 5, title: "Deutschland", gen: true,
    learn: [
      { t: "Bundesländer", b: "Deutschland hat <b>16 Bundesländer</b>. Berlin, Hamburg und Bremen sind Stadtstaaten. Hauptstadt ist <b>Berlin</b>." },
      { t: "Großlandschaften", b: "Von Nord nach Süd: <b>Norddeutsches Tiefland, Mittelgebirgsland, Alpenvorland, Alpen</b>." },
      { t: "Rekorde", b: "Höchster Berg: <b>Zugspitze</b> (2.962 m). Größte Insel: <b>Rügen</b>. Längste Fließstrecke in Deutschland: <b>Rhein</b>." },
      { t: "Küsten", b: "An der <b>Nordsee</b> wechseln <b>Ebbe und Flut</b> (Gezeiten). Bei Ebbe fällt das Wattenmeer trocken. Die <b>Ostsee</b> hat kaum Gezeiten." }
    ],
    qs: [
      { q: "Wie heißt der höchste Berg Deutschlands?", o: ["Zugspitze", "Brocken", "Fichtelberg", "Feldberg"], ex: "Die Zugspitze ist 2.962 m hoch und liegt in den Alpen." },
      { q: "Wie viele Bundesländer hat Deutschland?", o: ["16", "12", "15", "18"], ex: "Seit der Wiedervereinigung 1990 sind es 16." },
      { q: "Welche ist die größte deutsche Insel?", o: ["Rügen", "Sylt", "Usedom", "Fehmarn"], ex: "Rügen liegt in der Ostsee und gehört zu Mecklenburg-Vorpommern." },
      { q: "Welche Großlandschaft liegt im Norden Deutschlands?", o: ["Norddeutsches Tiefland", "Alpenvorland", "Mittelgebirgsland", "Alpen"], ex: "Das Tiefland ist flach und liegt an Nord- und Ostsee." },
      { q: "Wie nennt man den Wechsel von Ebbe und Flut?", o: ["Gezeiten", "Jahreszeiten", "Strömung", "Brandung"], ex: "Die Gezeiten entstehen vor allem durch die Anziehungskraft des Mondes." },
      { q: "Welcher Fluss hat in Deutschland die längste Fließstrecke?", o: ["Rhein", "Elbe", "Donau", "Main"], ex: "Der Rhein fließt etwa 865 km durch Deutschland." }
    ] },
  { id: "geo5-sachsen", s: "geo", g: 5, title: "Sachsen",
    learn: [
      { t: "Städte", b: "Landeshauptstadt ist <b>Dresden</b>, die größte Stadt ist <b>Leipzig</b>. Weitere große Städte: Chemnitz (Kulturhauptstadt Europas 2025), Zwickau." },
      { t: "Landschaften", b: "Im Süden das <b>Erzgebirge</b> mit dem <b>Fichtelberg</b> (1.215 m), dem höchsten Berg Sachsens. Das <b>Elbsandsteingebirge</b> (Sächsische Schweiz) mit der Bastei. Im Norden die Leipziger Tieflandsbucht, im Osten die Lausitz, im Westen das Vogtland." },
      { t: "Flüsse und Nachbarn", b: "Die <b>Elbe</b> durchfließt Sachsen und Dresden. Nachbarstaaten: <b>Polen und Tschechien</b>. Nachbarländer: Bayern, Thüringen, Sachsen-Anhalt, Brandenburg." },
      { t: "Erzgebirge und Lausitz", b: "Im Erzgebirge wurden jahrhundertelang <b>Silber und Zinn</b> abgebaut, bekannt ist auch die Holzkunst. In der Lausitz leben die <b>Sorben</b> mit eigener Sprache." }
    ],
    qs: [
      { q: "Wie heißt der höchste Berg Sachsens?", o: ["Fichtelberg", "Zugspitze", "Brocken", "Lilienstein"], ex: "Der Fichtelberg im Erzgebirge ist 1.215 m hoch." },
      { q: "Welche ist die größte Stadt Sachsens?", o: ["Leipzig", "Dresden", "Chemnitz", "Zwickau"], ex: "Leipzig hat mehr Einwohner als die Landeshauptstadt Dresden." },
      { q: "Welcher Fluss fließt durch Dresden?", o: ["Elbe", "Mulde", "Spree", "Saale"], ex: "Die Elbe durchfließt Sachsen von Südosten nach Nordwesten." },
      { q: "Zu welchem Gebirge gehört die Sächsische Schweiz?", o: ["Elbsandsteingebirge", "Erzgebirge", "Harz", "Alpen"], ex: "Die Felsen der Sächsischen Schweiz bestehen aus Sandstein." },
      { q: "Welche Nachbarstaaten hat Sachsen?", o: ["Polen und Tschechien", "Österreich und Polen", "Tschechien und Ungarn", "Dänemark und Polen"], ex: "Sachsen grenzt im Osten an Polen und im Süden an Tschechien." },
      { q: "Wofür ist das Erzgebirge geschichtlich bekannt?", o: ["Bergbau (Silber, Zinn)", "Weinbau", "Fischfang", "Ölförderung"], ex: "Der Name kommt von den Erzen, die hier abgebaut wurden." },
      { q: "Welches Volk mit eigener Sprache lebt in der Lausitz?", o: ["die Sorben", "die Basken", "die Friesen", "die Bretonen"], ex: "Die Sorben sind eine anerkannte nationale Minderheit." },
      { q: "Welche sächsische Stadt war 2025 Kulturhauptstadt Europas?", o: ["Chemnitz", "Leipzig", "Dresden", "Görlitz"], ex: "Chemnitz trug 2025 den Titel Kulturhauptstadt Europas." }
    ] },
  { id: "geo6-europa", s: "geo", g: 6, title: "Europa", gen: true,
    learn: [
      { t: "Grenze zu Asien", b: "Europa und Asien bilden zusammen Eurasien. Als Grenze gelten u. a. das <b>Uralgebirge</b>, der Uralfluss, das Kaspische Meer und der Bosporus." },
      { t: "Halbinseln", b: "<b>Skandinavische Halbinsel</b> (Norwegen, Schweden), <b>Iberische Halbinsel</b> (Spanien, Portugal), <b>Apenninenhalbinsel</b> (Italien), Balkanhalbinsel." },
      { t: "Flüsse und Berge", b: "Längster Fluss Europas: <b>Wolga</b>. Höchster Berg der Alpen: <b>Mont Blanc</b> (rund 4.800 m). Ein aktiver Vulkan auf Sizilien: der <b>Ätna</b>." },
      { t: "Klima", b: "Im Westen herrscht <b>Seeklima</b> (milde Winter, kühle Sommer), auch dank der warmen Meeresströmung <b>Golfstrom</b>. Nach Osten wird es kontinentaler (kalte Winter, heiße Sommer)." }
    ],
    qs: [
      { q: "Welches Gebirge gilt als Grenze zwischen Europa und Asien?", o: ["Ural", "Alpen", "Pyrenäen", "Karpaten"], ex: "Das Uralgebirge liegt in Russland." },
      { q: "Welche Länder liegen auf der Iberischen Halbinsel?", o: ["Spanien und Portugal", "Italien und Malta", "Norwegen und Schweden", "Griechenland und Albanien"], ex: "Die Iberische Halbinsel liegt im Südwesten Europas." },
      { q: "Welcher ist der längste Fluss Europas?", o: ["Wolga", "Donau", "Rhein", "Elbe"], ex: "Die Wolga ist rund 3.500 km lang und fließt ins Kaspische Meer." },
      { q: "Welches Land ist bekannt für seine Fjorde?", o: ["Norwegen", "Spanien", "Ungarn", "Polen"], ex: "Fjorde sind von Gletschern ausgeschürfte, vom Meer überflutete Täler." },
      { q: "Was ist der Golfstrom?", o: ["eine warme Meeresströmung", "ein Fluss in Spanien", "ein kalter Wind", "ein Golfplatz"], ex: "Er bringt warmes Wasser nach Nordwesteuropa und sorgt für milde Winter." },
      { q: "Wie viele Nachbarstaaten hat Deutschland?", o: ["9", "7", "8", "10"], ex: "Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande." },
      { q: "Wie heißt der bekannte Vulkan auf Sizilien?", o: ["Ätna", "Vesuv", "Mont Blanc", "Hekla"], ex: "Der Ätna ist einer der aktivsten Vulkane Europas. Der Vesuv liegt bei Neapel." },
      { q: "Wie ist das Klima in Westeuropa?", o: ["milde Winter, kühle Sommer", "sehr kalte Winter, heiße Sommer", "immer heiß und trocken", "ganzjährig Schnee"], ex: "Das ist Seeklima (maritimes Klima)." }
    ] },
  { id: "geo6-klima", s: "geo", g: 6, title: "Wetter und Klima",
    learn: [
      { t: "Wetter und Klima", b: "<b>Wetter</b> ist der Zustand der Luft an einem Ort zu einem bestimmten Zeitpunkt. <b>Klima</b> ist das durchschnittliche Wetter über viele Jahre (mindestens 30)." },
      { t: "Messen", b: "Temperatur: Thermometer (°C). Niederschlag: Regenmesser (mm). Luftdruck: Barometer. Wind wird nach der Richtung benannt, <b>aus der er kommt</b>: Westwind kommt aus Westen." },
      { t: "Klimadiagramm", b: "Die <b>Kurve</b> zeigt die Monatsmitteltemperatur, die <b>Säulen</b> zeigen den Niederschlag pro Monat." },
      { t: "Höhe", b: "Mit zunehmender Höhe <b>sinkt</b> die Temperatur. Deshalb liegt auf hohen Bergen oft Schnee." }
    ],
    qs: [
      { q: "Was beschreibt das Klima?", o: ["das durchschnittliche Wetter über viele Jahre", "das Wetter von heute", "die Windrichtung um 12 Uhr", "die Temperatur im Klassenraum"], ex: "Klima = langjähriger Durchschnitt (mindestens 30 Jahre)." },
      { q: "Womit misst man den Niederschlag?", o: ["Regenmesser", "Thermometer", "Barometer", "Kompass"], ex: "Niederschlag wird in Millimetern (mm) angegeben: 1 mm = 1 Liter pro m²." },
      { q: "Ein Westwind kommt …", o: ["aus Westen", "nach Westen", "aus Osten", "aus Norden"], ex: "Winde werden nach ihrer Herkunftsrichtung benannt." },
      { q: "Was zeigen die Säulen in einem Klimadiagramm?", o: ["den Niederschlag", "die Temperatur", "die Sonnenstunden", "den Wind"], ex: "Säulen = Niederschlag, Kurve = Temperatur." },
      { q: "Was passiert mit der Temperatur, wenn man einen Berg hinaufsteigt?", o: ["Sie sinkt.", "Sie steigt.", "Sie bleibt gleich.", "Sie schwankt stark."], ex: "Pro 100 Höhenmeter wird es im Schnitt etwa ein halbes Grad kühler." },
      { q: "Womit misst man den Luftdruck?", o: ["Barometer", "Thermometer", "Regenmesser", "Lineal"], ex: "Das Barometer misst den Luftdruck, z. B. in Hektopascal (hPa)." }
    ] }
];
