/* ===== Zusatzinhalte: Theorie, Beispiele, Mitmach-Übungen =====
   theory: [{h, p}]           – Abschnitte, werden auch vorgelesen
   examples: [{task, steps, answer}] – Schritt-für-Schritt-Beispiele
   match: [[links, rechts]]   – Zuordnen
   order: {prompt, items}     – Reihenfolge (items in richtiger Reihenfolge)
   spot: [{prompt, text}]     – Wort-Detektiv (*Wort* = richtig)
   widget: Name eines Entdecker-Werkzeugs                                  */
const EXTRA = {
  "d5-wortarten": {
    theory: [
      { h: "Warum Wortarten?", p: "Jedes Wort in einem Satz gehört zu einer Wortart. Wenn du die Wortarten kennst, verstehst du Texte besser, schreibst richtig groß und klein und kannst deine eigenen Sätze abwechslungsreicher gestalten. Man unterscheidet veränderbare Wortarten wie Nomen, Verben und Adjektive und unveränderbare wie Präpositionen und Konjunktionen." },
      { h: "Nomen erkennen", p: "Nomen bezeichnen Lebewesen und Gegenstände, aber auch Dinge, die man nicht anfassen kann, zum Beispiel Angst, Mut oder Freundschaft. Mit der Artikelprobe findest du sie: Kannst du der, die oder das davorsetzen, ist es meist ein Nomen. Auch Endungen wie -ung, -heit, -keit und -nis zeigen ein Nomen an: die Zeitung, die Freiheit, das Erlebnis." },
      { h: "Die vier Fälle", p: "Nomen verändern sich je nach Fall. Den Fall findest du mit einer Frage: Nominativ – Wer oder was? Genitiv – Wessen? Dativ – Wem? Akkusativ – Wen oder was? Beispiel: der Hund (Nominativ), des Hundes (Genitiv), dem Hund (Dativ), den Hund (Akkusativ)." },
      { h: "Verben und ihre Formen", p: "Verben verändern ihre Form je nach Person: ich spiele, du spielst, er spielt, wir spielen, ihr spielt, sie spielen. Die Grundform heißt Infinitiv und endet meist auf -en. Die Hilfsverben sein, haben und werden helfen beim Bilden von Zeitformen." },
      { h: "Adjektive und Steigerung", p: "Adjektive beschreiben, wie etwas ist. Oft stehen sie zwischen Artikel und Nomen: der rote Ball. Viele Adjektive kann man steigern: Positiv (klein), Komparativ (kleiner), Superlativ (am kleinsten). Einige werden unregelmäßig gesteigert: gut – besser – am besten, viel – mehr – am meisten." }
    ],
    examples: [
      { task: "Bestimme die Wortarten: „Der mutige Ritter reitet durch den Wald.“", steps: ["Artikelprobe: „Ritter“ und „Wald“ haben einen Artikel – Nomen.", "„reitet“ sagt, was der Ritter tut, und lässt sich beugen (ich reite) – Verb.", "„mutige“ beschreibt den Ritter – Adjektiv.", "„Der“ und „den“ sind Artikel, „durch“ ist eine Präposition."], answer: "Artikel – Adjektiv – Nomen – Verb – Präposition – Artikel – Nomen" },
      { task: "Steigere das Adjektiv „hoch“.", steps: ["Positiv: hoch", "Komparativ: Endung -er, das c fällt weg: höher", "Superlativ: am + Endung -sten: am höchsten"], answer: "hoch – höher – am höchsten" }
    ],
    match: [["Nomen", "Freundschaft"], ["Verb", "rennen"], ["Adjektiv", "freundlich"], ["Präposition", "neben"], ["Personalpronomen", "ihr"], ["Artikel", "eine"]],
    spot: [
      { prompt: "Klicke alle Nomen an.", text: "Am *Morgen* packt *Lena* ihren *Rucksack* und geht mit ihrem *Bruder* zur *Schule*." },
      { prompt: "Klicke alle Verben an.", text: "Die Katze *springt* auf den Tisch und *frisst* den Käse, den Opa dort *vergessen* *hat*." },
      { prompt: "Klicke alle Adjektive an.", text: "Der *alte* Kapitän steuert das *große* Schiff durch den *dichten* Nebel." },
      { prompt: "Klicke alle Präpositionen an.", text: "Der Ball rollt *unter* das Sofa, *hinter* den Schrank und dann *in* die Küche." }
    ]
  },
  "d5-satzglieder": {
    theory: [
      { h: "Was ist ein Satzglied?", p: "Ein Satz besteht aus Satzgliedern. Ein Satzglied kann aus einem einzigen Wort bestehen, zum Beispiel Lena, oder aus mehreren Wörtern, zum Beispiel der kleine braune Hund. Mit der Umstellprobe findest du heraus, welche Wörter zusammengehören: Was beim Umstellen zusammenbleibt, ist ein Satzglied." },
      { h: "Das Prädikat", p: "Das Prädikat ist das wichtigste Satzglied. Es besteht aus einem Verb. Im Aussagesatz steht das gebeugte Verb immer an zweiter Satzgliedstelle. Manchmal ist das Prädikat zweiteilig: Ich rufe dich morgen an. Die beiden Teile bilden dann eine Satzklammer." },
      { h: "Subjekt und Objekte", p: "Das Subjekt gibt an, wer oder was etwas tut. Es steht im Nominativ und passt in der Form zum Prädikat: Der Hund bellt, die Hunde bellen. Objekte ergänzen das Prädikat. Das Dativobjekt erfragst du mit Wem?, das Akkusativobjekt mit Wen oder was?. Frage immer mit dem ganzen Prädikat: Wem hilft Tom?" },
      { h: "Adverbiale Bestimmungen", p: "Sie geben die näheren Umstände an. Zeit: Wann? Wie lange? Ort: Wo? Wohin? Woher? Art und Weise: Wie? Grund: Warum? Adverbiale Bestimmungen machen Texte genauer und anschaulicher." }
    ],
    examples: [
      { task: "Bestimme die Satzglieder: „Am Wochenende schenkt Oma ihrem Enkel ein Fahrrad.“", steps: ["Umstellprobe: Oma | schenkt | ihrem Enkel | am Wochenende | ein Fahrrad. Es sind 5 Satzglieder.", "Prädikat – Was tut Oma? schenkt", "Subjekt – Wer oder was schenkt? Oma", "Dativobjekt – Wem schenkt Oma etwas? ihrem Enkel", "Akkusativobjekt – Wen oder was schenkt Oma? ein Fahrrad", "Adverbiale Bestimmung der Zeit – Wann? am Wochenende"], answer: "Am Wochenende (Zeit) | schenkt (Prädikat) | Oma (Subjekt) | ihrem Enkel (Dativobjekt) | ein Fahrrad (Akkusativobjekt)" }
    ],
    match: [["Subjekt", "Wer oder was?"], ["Dativobjekt", "Wem?"], ["Akkusativobjekt", "Wen oder was?"], ["Adverbiale der Zeit", "Wann?"], ["Adverbiale des Ortes", "Wo?"], ["Adverbiale des Grundes", "Warum?"]],
    spot: [
      { prompt: "Klicke alle Wörter des Subjekts an.", text: "Gestern hat *der* *neue* *Trainer* uns gelobt." },
      { prompt: "Klicke das Dativobjekt an.", text: "Max leiht *seiner* *Freundin* ein Buch." },
      { prompt: "Klicke das Akkusativobjekt an.", text: "Im Zoo füttert der Pfleger *die* *Elefanten*." },
      { prompt: "Klicke das Prädikat an (beide Teile).", text: "Morgen *rufe* ich dich *an*." }
    ]
  },
  "d5-rechtschreibung": {
    theory: [
      { h: "Rechtschreibstrategien", p: "Viele Fehler kannst du mit Strategien vermeiden. Beim Schwingen sprichst du ein Wort deutlich in Silben: Fahr-rad. Beim Verlängern bildest du die Mehrzahl oder eine andere Form: der Hund, die Hunde. Beim Ableiten suchst du ein verwandtes Wort: Räuber kommt von rauben. Manche Wörter musst du dir einfach merken, zum Beispiel Vater oder Vogel." },
      { h: "Kurze und lange Vokale", p: "Nach einem kurzen, betonten Vokal folgen meist zwei Konsonanten. Hörst du nur einen, wird er verdoppelt: Ball, Mutter, Sonne. Statt kk schreibt man ck, statt zz schreibt man tz: Decke, Katze. Ein langer Vokal wird oft gar nicht markiert (Tor), manchmal mit h (Fahne), mit Doppelvokal (Meer) oder beim i mit ie (Biene)." },
      { h: "s, ss und ß", p: "Das ß steht nur nach einem langen Vokal oder nach au, ei und eu: Fuß, Straße, heißen. Nach einem kurzen Vokal schreibt man ss: Kuss, Wasser. Achte auf Wortfamilien: essen, er aß. Wissen, er weiß, er wusste." },
      { h: "das und dass", p: "Das Wort das ist ein Artikel (das Haus) oder ein Pronomen (Das Haus, das dort steht). Du kannst es durch dieses, jenes oder welches ersetzen. Das Wort dass ist eine Konjunktion und leitet einen Nebensatz ein, oft nach Verben wie wissen, hoffen, glauben oder sagen: Ich glaube, dass es klappt." },
      { h: "Großschreibung", p: "Groß schreibt man Satzanfänge, Nomen und Eigennamen. Auch Verben und Adjektive werden zu Nomen, wenn ein Begleiter davorsteht: das Lachen, beim Turnen, viel Gutes, etwas Neues. Achte auf versteckte Artikel: beim heißt bei dem, zum heißt zu dem, im heißt in dem." }
    ],
    examples: [
      { task: "Schreibt man „Ta_“ am Ende mit g oder k?", steps: ["Am Wortende klingen g und k gleich.", "Verlängern: der Tag – die Tage.", "Jetzt hörst du deutlich ein g."], answer: "Tag – mit g" },
      { task: "„Ich weiß, ___ du das schaffst.“ – das oder dass?", steps: ["Ersatzprobe: „Ich weiß, welches du das schaffst“ ergibt keinen Sinn.", "Das Wort leitet einen Nebensatz nach „wissen“ ein.", "Also ist es die Konjunktion."], answer: "dass" }
    ],
    match: [["Verlängern", "Hund – Hunde"], ["Ableiten", "Häuser – Haus"], ["Schwingen", "Ba-na-ne"], ["ck nach kurzem Vokal", "Decke"], ["tz nach kurzem Vokal", "Katze"], ["ie für langes i", "Biene"]],
    spot: [
      { prompt: "Klicke die Wörter an, die großgeschrieben werden müssten.", text: "Gestern habe ich beim *lesen* etwas *spannendes* über *ritter* gelernt." },
      { prompt: "Klicke die falsch geschriebenen Wörter an.", text: "Am Strand war das Wasser warm und der *Sant* heiß, wir *assen* ein Eis." }
    ]
  },
  "d5-zeitformen": {
    theory: [
      { h: "Zeit und Zeitform", p: "Verben können ausdrücken, wann etwas geschieht. Die wichtigsten Zeitformen sind Präsens, Präteritum, Perfekt, Plusquamperfekt und Futur I. Eine Zeitform heißt auch Tempus, die Mehrzahl ist Tempora." },
      { h: "Das Präsens", p: "Das Präsens verwendest du für Gegenwärtiges (Ich lese gerade), für Dinge, die immer gelten (Die Erde dreht sich), und oft auch für Zukünftiges, wenn eine Zeitangabe dabei ist (Morgen fahren wir los)." },
      { h: "Starke und schwache Verben", p: "Schwache Verben bilden das Präteritum mit -te: spielen, spielte, gespielt. Starke Verben ändern ihren Stammvokal: singen, sang, gesungen. Fahren, fuhr, gefahren. Die Formen der starken Verben musst du lernen." },
      { h: "Perfekt mit haben oder sein", p: "Die meisten Verben bilden das Perfekt mit haben: Ich habe gelesen. Verben der Bewegung und der Veränderung nehmen sein: Ich bin gelaufen, er ist eingeschlafen. Das Plusquamperfekt bildest du genauso, nur mit hatte oder war." },
      { h: "Zeitformen beim Erzählen", p: "Wenn du schriftlich erzählst, nutzt du das Präteritum. Was davor passiert ist, steht im Plusquamperfekt: Nachdem wir das Zelt aufgebaut hatten, begann es zu regnen." }
    ],
    examples: [
      { task: "Bilde alle Zeitformen von „ich laufe“.", steps: ["Präsens: ich laufe", "Präteritum: ich lief (starkes Verb)", "Perfekt: ich bin gelaufen (Bewegung, also sein)", "Plusquamperfekt: ich war gelaufen", "Futur I: ich werde laufen"], answer: "laufe – lief – bin gelaufen – war gelaufen – werde laufen" }
    ],
    match: [["Präsens", "er schreibt"], ["Präteritum", "er schrieb"], ["Perfekt", "er hat geschrieben"], ["Plusquamperfekt", "er hatte geschrieben"], ["Futur I", "er wird schreiben"]],
    order: { prompt: "Ordne von der fernsten Vergangenheit bis zur Zukunft.", items: ["Ich hatte gegessen.", "Ich aß.", "Ich esse.", "Ich werde essen."] },
    spot: [
      { prompt: "Klicke alle Verben im Präteritum an.", text: "Der Fuchs *schlich* zum Hof, *sah* die Hühner und *wartete* geduldig." },
      { prompt: "Klicke beide Teile des Perfekts an.", text: "Wir *sind* gestern lange im Wald *gewandert*." }
    ]
  },
  "d6-textsorten": {
    theory: [
      { h: "Volksmärchen und Kunstmärchen", p: "Volksmärchen wurden lange mündlich weitererzählt, bevor jemand sie aufschrieb. Die Brüder Grimm sammelten sie im 19. Jahrhundert. Kunstmärchen hat dagegen ein bestimmter Dichter erfunden, zum Beispiel Hans Christian Andersen mit „Die kleine Meerjungfrau“." },
      { h: "Typische Märchenmerkmale", p: "Die Figuren sind meist eindeutig gut oder böse und haben oft keinen eigenen Namen, etwa die Königstochter oder der Müller. Der Held muss Prüfungen bestehen, es gibt Zaubergegenstände und sprechende Tiere. Märchen enden meist glücklich: Und wenn sie nicht gestorben sind, dann leben sie noch heute." },
      { h: "Aufbau einer Fabel", p: "Eine Fabel ist kurz und hat oft diesen Aufbau: Ausgangssituation, Rede und Gegenrede der Tiere, überraschende Lösung und Lehre. Die Tiere stehen für menschliche Eigenschaften: der Fuchs für List, der Löwe für Macht, das Lamm für Unschuld. So kann man Menschen kritisieren, ohne sie beim Namen zu nennen." },
      { h: "Sagen", p: "Auch Sagen wurden mündlich überliefert. Sie nennen genaue Orte, manchmal auch Zeiten oder Personen, und wirken dadurch glaubwürdig. Es gibt Heldensagen, zum Beispiel aus der griechischen Antike, und Orts- oder Heimatsagen, die etwa erklären, wie ein Felsen zu seinem Namen kam." }
    ],
    examples: [
      { task: "Märchen, Fabel oder Sage? „Ein Wolf und ein Lamm kamen an einen Bach, um zu trinken …“", steps: ["Die Hauptfiguren sind Tiere.", "Ort und Zeit sind nicht genau angegeben.", "Es geht um einen Streit zwischen Stark und Schwach – daraus folgt eine Lehre."], answer: "Fabel („Der Wolf und das Lamm“ nach Äsop)" }
    ],
    match: [["Märchen", "Es war einmal …"], ["Fabel", "Tiere und eine Lehre"], ["Sage", "wahrer Kern, bestimmter Ort"], ["Brüder Grimm", "Märchensammler"], ["Äsop", "Fabeldichter"], ["Fuchs", "listig"]],
    order: { prompt: "Bringe den typischen Aufbau einer Fabel in die richtige Reihenfolge.", items: ["Ausgangssituation", "Rede und Gegenrede", "Lösung", "Lehre"] }
  },
  "d6-satzbau": {
    theory: [
      { h: "Der Hauptsatz", p: "Ein Hauptsatz kann allein stehen. Das gebeugte Verb steht an zweiter Stelle: Wir gehen heute ins Kino. Zwei Hauptsätze können mit und, oder, aber, denn und doch verbunden werden. Vor aber, denn und doch steht immer ein Komma." },
      { h: "Der Nebensatz", p: "Ein Nebensatz kann nicht allein stehen. Er wird oft durch eine Konjunktion eingeleitet, zum Beispiel weil, da, dass, ob, wenn, als, obwohl, damit oder nachdem. Das gebeugte Verb steht am Ende. Ein Nebensatz kann vor, nach oder mitten im Hauptsatz stehen und wird immer durch Komma abgetrennt." },
      { h: "Relativsätze", p: "Relativsätze erklären ein Nomen genauer. Sie beginnen mit einem Relativpronomen wie der, die, das oder welcher: Das ist der Hund, der immer bellt. Auch Relativsätze werden durch Kommas abgetrennt." },
      { h: "Wörtliche Rede", p: "Wörtliche Rede steht in Anführungszeichen. Der Begleitsatz kann vorn, hinten oder in der Mitte stehen. Vorn: Mia sagt: „Ich komme mit.“ Hinten: „Ich komme mit“, sagt Mia. In der Mitte: „Ich komme“, sagt Mia, „gleich mit.“" }
    ],
    examples: [
      { task: "Setze die Kommas: „Wenn es regnet bleiben wir drinnen weil wir nicht nass werden wollen.“", steps: ["Suche die gebeugten Verben: regnet, bleiben, wollen.", "„Wenn es regnet“ – Verb am Ende, also Nebensatz.", "„bleiben wir drinnen“ – Hauptsatz.", "„weil wir nicht nass werden wollen“ – Verb am Ende, also Nebensatz.", "Zwischen den Teilsätzen steht jeweils ein Komma."], answer: "Wenn es regnet, bleiben wir drinnen, weil wir nicht nass werden wollen." }
    ],
    match: [["Aussagesatz", "endet mit Punkt"], ["Fragesatz", "endet mit Fragezeichen"], ["Aufforderungssatz", "endet mit Ausrufezeichen"], ["Nebensatz", "Verb am Ende"], ["Hauptsatz", "Verb an 2. Stelle"], ["Satzgefüge", "Hauptsatz + Nebensatz"]],
    spot: [
      { prompt: "Klicke die Konjunktionen an, die einen Nebensatz einleiten.", text: "Ich bleibe hier, *weil* es regnet, und hoffe, *dass* es bald aufhört." },
      { prompt: "Klicke die Wörter an, hinter denen ein Komma fehlt.", text: "Ich kaufe *Brot* *Milch* und *Eier* obwohl der Kühlschrank voll ist." },
      { prompt: "Klicke das Relativpronomen an.", text: "Das ist die Brücke, *die* wir gestern gemalt haben." }
    ]
  },

  /* ================= MATHE ================= */
  "m5-zahlen": {
    theory: [
      { h: "Das Zehnersystem", p: "Wir schreiben Zahlen mit den zehn Ziffern 0 bis 9. Wo eine Ziffer steht, bestimmt ihren Wert: In 555 bedeutet die erste 5 fünf Hunderter, die zweite fünf Zehner und die letzte fünf Einer. Darum heißt unser System Stellenwertsystem." },
      { h: "Große Zahlen lesen", p: "Teile große Zahlen von rechts in Dreiergruppen. 4.038.120 liest man: vier Millionen achtunddreißigtausendeinhundertzwanzig. Nach der Million folgen Milliarde mit 9 Nullen, Billion mit 12 Nullen und Billiarde mit 15 Nullen." },
      { h: "Vergleichen und Ordnen", p: "Auf dem Zahlenstrahl liegen größere Zahlen weiter rechts. Zum Vergleichen schreibst du das Zeichen kleiner als oder größer als: 3.999 ist kleiner als 4.000. Jede natürliche Zahl hat einen Nachfolger, also die Zahl plus 1. Jede Zahl außer 0 hat einen Vorgänger, also die Zahl minus 1." },
      { h: "Runden und Überschlagen", p: "Gerundete Zahlen kann man sich leichter merken und mit ihnen leichter rechnen. Mit einem Überschlag prüfst du, ob ein Ergebnis ungefähr stimmen kann: 398 plus 607 ist ungefähr 400 plus 600, also 1.000. Gerundete Werte kennzeichnest du mit dem Zeichen ungefähr gleich." },
      { h: "Römische Zahlzeichen", p: "Die Römer kannten keine Null und keine Stellenwerte. Gleiche Zeichen werden addiert: III ist 3. Höchstens drei gleiche Zeichen stehen nebeneinander. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IX ist 9, XL ist 40, CM ist 900." }
    ],
    examples: [
      { task: "Runde 74.583 auf Tausender.", steps: ["Die Tausenderziffer ist die 4 in 74.583.", "Rechts daneben (Hunderterstelle) steht eine 5.", "Bei 5 wird aufgerundet: Aus 4 wird 5, alle Stellen dahinter werden 0."], answer: "75.000" },
      { task: "Schreibe 1994 als römische Zahl.", steps: ["1000 = M", "900 = CM", "90 = XC", "4 = IV"], answer: "MCMXCIV" }
    ],
    match: [["I", "1"], ["V", "5"], ["X", "10"], ["L", "50"], ["C", "100"], ["M", "1000"]],
    order: { prompt: "Ordne von klein nach groß.", items: ["9.909", "9.990", "10.009", "10.090", "100.900"] },
    widget: "runden"
  },
  "m5-rechnen": {
    theory: [
      { h: "Addition und Subtraktion", p: "Bei der Addition heißen die Zahlen Summanden, das Ergebnis heißt Summe. Bei der Subtraktion rechnet man Minuend minus Subtrahend, das Ergebnis heißt Differenz. Die Subtraktion ist die Umkehrung der Addition – damit kannst du jedes Ergebnis mit einer Probe überprüfen." },
      { h: "Multiplikation und Division", p: "Faktor mal Faktor ergibt das Produkt. Dividend geteilt durch Divisor ergibt den Quotienten. Mit 10, 100 oder 1000 multiplizieren heißt: eine, zwei oder drei Nullen anhängen. Durch 0 kann man nicht teilen, aber 0 geteilt durch eine Zahl ergibt 0." },
      { h: "Rechenregeln", p: "Erstens: Was in Klammern steht, wird zuerst gerechnet. Zweitens: Punktrechnung geht vor Strichrechnung. Drittens: Sonst rechnet man von links nach rechts. Beispiel: 20 minus 4 mal 3 ist 20 minus 12, also 8." },
      { h: "Geschickt rechnen", p: "Bei Addition und Multiplikation darfst du die Zahlen vertauschen und Klammern versetzen. Suche Partner, die runde Zahlen ergeben: 17 plus 48 plus 33 ist 17 plus 33 plus 48, also 98. Das Verteilungsgesetz hilft beim Kopfrechnen: 6 mal 47 ist 6 mal 40 plus 6 mal 7, also 282." },
      { h: "Schriftlich rechnen", p: "Große Zahlen rechnest du schriftlich. Schreibe die Stellen genau untereinander, beginne bei den Einern und notiere die Überträge. Mache vorher einen Überschlag, damit du grobe Fehler sofort bemerkst." }
    ],
    examples: [
      { task: "Berechne 3 · (12 − 4) + 18 : 6.", steps: ["Klammer zuerst: 12 − 4 = 8", "Punkt vor Strich: 3 · 8 = 24 und 18 : 6 = 3", "Zum Schluss: 24 + 3 = 27"], answer: "27" },
      { task: "Rechne geschickt: 25 · 13 · 4.", steps: ["Vertauschen: 25 · 4 · 13", "25 · 4 = 100", "100 · 13 = 1.300"], answer: "1.300" }
    ],
    match: [["Summe", "Ergebnis von +"], ["Differenz", "Ergebnis von −"], ["Produkt", "Ergebnis von ·"], ["Quotient", "Ergebnis von :"], ["Faktor", "Zahl, die multipliziert wird"], ["Summand", "Zahl, die addiert wird"]],
    order: { prompt: "In welcher Reihenfolge rechnest du?", items: ["Klammern", "Punktrechnung (· und :)", "Strichrechnung (+ und −)"] }
  },
  "m5-groessen": {
    theory: [
      { h: "Was ist eine Größe?", p: "Eine Größe besteht aus einer Maßzahl und einer Einheit, zum Beispiel 5 Meter, 3 Kilogramm oder 20 Minuten. Ohne Einheit ist die Angabe sinnlos, denn 5 könnte alles bedeuten. Größen kannst du nur addieren oder vergleichen, wenn sie in derselben Einheit stehen." },
      { h: "Umrechnungszahlen", p: "Bei Längen ist die Umrechnungszahl meist 10 – zwischen Millimeter, Zentimeter, Dezimeter und Meter –, zwischen Meter und Kilometer aber 1000. Bei Massen ist sie 1000: Milligramm, Gramm, Kilogramm, Tonne. Bei der Zeit gibt es keine einheitliche Zahl: 60 Sekunden sind eine Minute, 60 Minuten eine Stunde, 24 Stunden ein Tag." },
      { h: "Kommaschreibweise", p: "Größen kann man auch mit Komma schreiben: 3,45 Meter sind 3 Meter und 45 Zentimeter. 2,5 Kilogramm sind 2500 Gramm. Beim Geld stehen nach dem Komma die Cent: 4,07 Euro sind 4 Euro und 7 Cent." },
      { h: "Sachaufgaben lösen", p: "Lies die Aufgabe genau und notiere, was gegeben und was gesucht ist. Rechne alle Größen in dieselbe Einheit um, bevor du rechnest. Schreibe am Ende einen Antwortsatz mit Einheit." }
    ],
    examples: [
      { task: "Ein Film beginnt um 17:45 Uhr und dauert 1 h 50 min. Wann endet er?", steps: ["17:45 Uhr + 15 min = 18:00 Uhr", "Es bleiben noch 1 h 35 min übrig.", "18:00 Uhr + 1 h 35 min = 19:35 Uhr"], answer: "um 19:35 Uhr" },
      { task: "Rechne 3,2 kg in Gramm um.", steps: ["1 kg = 1.000 g", "3,2 · 1.000 = 3.200", "Das Komma rückt drei Stellen nach rechts."], answer: "3.200 g" }
    ],
    match: [["1 km", "1.000 m"], ["1 m", "100 cm"], ["1 kg", "1.000 g"], ["1 t", "1.000 kg"], ["1 h", "60 min"], ["1 Tag", "24 h"]],
    order: { prompt: "Ordne die Längen von klein nach groß.", items: ["8 mm", "5 cm", "3 dm", "2 m", "1 km"] }
  },
  "m5-geometrie": {
    theory: [
      { h: "Strecke, Strahl, Gerade", p: "Eine Strecke hat zwei Endpunkte und eine feste Länge, zum Beispiel ist die Strecke AB 5 Zentimeter lang. Ein Strahl hat einen Anfangspunkt und ist auf einer Seite unbegrenzt. Eine Gerade ist auf beiden Seiten unbegrenzt." },
      { h: "Rechteck und Quadrat", p: "Ein Rechteck hat vier rechte Winkel. Gegenüberliegende Seiten sind gleich lang und parallel. Ein Quadrat ist ein besonderes Rechteck, bei dem alle vier Seiten gleich lang sind." },
      { h: "Der Umfang", p: "Der Umfang ist die Länge der Randlinie. Stell dir vor, du läufst einmal um ein Grundstück herum. Beim Rechteck rechnest du zweimal die Länge plus zweimal die Breite. Der Umfang ist eine Länge und hat Einheiten wie Zentimeter oder Meter." },
      { h: "Der Flächeninhalt", p: "Der Flächeninhalt gibt an, wie viele Einheitsquadrate in eine Fläche passen. Ein Rechteck mit 4 Zentimeter Länge und 3 Zentimeter Breite hat 3 Reihen mit je 4 Quadraten, also 12 Quadratzentimeter. Zwischen den Flächeneinheiten ist die Umrechnungszahl 100. Für Grundstücke nutzt man auch Ar und Hektar: 1 Ar sind 100 Quadratmeter, 1 Hektar sind 100 Ar." },
      { h: "Das Koordinatensystem", p: "Im Koordinatensystem kann man Punkte genau angeben. P mit den Koordinaten 3 und 5 bedeutet: 3 nach rechts auf der x-Achse und 5 nach oben auf der y-Achse. Die Reihenfolge ist immer zuerst x, dann y." }
    ],
    examples: [
      { task: "Ein Garten ist 12 m lang und 8 m breit. Wie lang wird der Zaun, und wie groß ist die Fläche?", steps: ["Der Zaun entspricht dem Umfang: u = 2 · 12 m + 2 · 8 m = 40 m", "Fläche: A = 12 m · 8 m = 96 m²"], answer: "40 m Zaun und 96 m² Fläche" }
    ],
    match: [["Strecke", "zwei Endpunkte"], ["Strahl", "ein Anfangspunkt"], ["Gerade", "ohne Anfang und Ende"], ["Umfang Rechteck", "u = 2 · a + 2 · b"], ["Fläche Rechteck", "A = a · b"], ["1 m²", "100 dm²"]],
    widget: "rechteck"
  },
  "m6-brueche": {
    theory: [
      { h: "Brüche im Alltag", p: "Brüche beschreiben Anteile: eine halbe Pizza, ein Viertel der Klasse, eine Dreiviertelstunde. Der Bruchstrich bedeutet geteilt durch: drei Viertel ist dasselbe wie 3 geteilt durch 4." },
      { h: "Echte und unechte Brüche", p: "Bei einem echten Bruch ist der Zähler kleiner als der Nenner, zum Beispiel zwei Fünftel. Er ist kleiner als ein Ganzes. Bei einem unechten Bruch ist der Zähler größer, zum Beispiel sieben Viertel. Man kann ihn als gemischte Zahl schreiben: sieben Viertel sind ein Ganzes und drei Viertel." },
      { h: "Brüche vergleichen", p: "Bei gleichem Nenner ist der Bruch mit dem größeren Zähler größer: fünf Achtel sind mehr als drei Achtel. Bei gleichem Zähler ist der Bruch mit dem kleineren Nenner größer: ein Drittel ist mehr als ein Fünftel, denn Drittel sind größere Stücke. In allen anderen Fällen bringst du die Brüche auf einen gemeinsamen Nenner." },
      { h: "Addieren und Subtrahieren", p: "Nur gleichnamige Brüche, also Brüche mit gleichem Nenner, kann man direkt addieren oder subtrahieren: Zähler rechnen, Nenner beibehalten. Ungleichnamige Brüche machst du vorher durch Erweitern gleichnamig. Am Ende kürzt du so weit wie möglich." },
      { h: "Multiplizieren und Dividieren", p: "Brüche multiplizierst du, indem du Zähler mal Zähler und Nenner mal Nenner rechnest: zwei Drittel mal drei Viertel sind sechs Zwölftel, also ein Halb. Durch einen Bruch dividierst du, indem du mit seinem Kehrwert multiplizierst: ein Halb geteilt durch ein Viertel ist ein Halb mal vier, also 2." }
    ],
    examples: [
      { task: "Berechne 1/4 + 2/3.", steps: ["Hauptnenner: kgV(4, 3) = 12", "1/4 = 3/12 und 2/3 = 8/12", "3/12 + 8/12 = 11/12", "11/12 lässt sich nicht kürzen."], answer: "11/12" },
      { task: "Kürze 18/24 vollständig.", steps: ["ggT(18, 24) = 6", "18 : 6 = 3 und 24 : 6 = 4"], answer: "3/4" }
    ],
    match: [["1/2", "0,5"], ["1/4", "0,25"], ["3/4", "0,75"], ["1/5", "0,2"], ["1/10", "0,1"], ["2/5", "0,4"]],
    order: { prompt: "Ordne die Brüche der Größe nach (kleinster zuerst).", items: ["1/8", "1/4", "1/3", "1/2", "3/4"] },
    widget: "bruch"
  },
  "m6-dezimal": {
    theory: [
      { h: "Die erweiterte Stellenwerttafel", p: "Rechts vom Komma geht die Stellenwerttafel weiter: Zehntel, Hundertstel, Tausendstel. Die Zahl 2,345 bedeutet 2 Einer, 3 Zehntel, 4 Hundertstel und 5 Tausendstel." },
      { h: "Endnullen", p: "Nullen am Ende hinter dem Komma ändern den Wert nicht: 0,5 ist gleich 0,50 und gleich 0,500. Beim Vergleichen und beim schriftlichen Rechnen ist es hilfreich, sie anzuhängen." },
      { h: "Addieren und Subtrahieren", p: "Schreibe Komma unter Komma, fülle fehlende Stellen mit Nullen auf und rechne wie mit natürlichen Zahlen. Das Komma im Ergebnis steht genau unter den anderen Kommas." },
      { h: "Multiplizieren", p: "Rechne zuerst ohne Komma. Das Ergebnis hat so viele Nachkommastellen wie beide Faktoren zusammen. Beispiel: 0,3 mal 0,4. Ohne Komma ist 3 mal 4 gleich 12. Zusammen gibt es zwei Nachkommastellen, also 0,12." },
      { h: "Runden", p: "Dezimalbrüche rundest du wie natürliche Zahlen. 3,14159 auf Hundertstel gerundet ist 3,14, weil danach eine 1 folgt. 2,675 auf Zehntel gerundet ist 2,7, weil danach eine 7 folgt." }
    ],
    examples: [
      { task: "Berechne 4,7 + 12,35.", steps: ["Komma unter Komma: 4,70 und 12,35", "Hundertstel: 0 + 5 = 5", "Zehntel: 7 + 3 = 10, schreibe 0, Übertrag 1", "Einer: 4 + 2 + 1 = 7, Zehner: 1"], answer: "17,05" },
      { task: "Berechne 1,2 · 0,3.", steps: ["Ohne Komma: 12 · 3 = 36", "Nachkommastellen: 1 + 1 = 2", "36 wird zu 0,36"], answer: "0,36" }
    ],
    match: [["0,5", "1/2"], ["0,25", "1/4"], ["0,1", "1/10"], ["0,01", "1/100"], ["0,75", "3/4"], ["0,125", "1/8"]],
    order: { prompt: "Ordne von klein nach groß.", items: ["0,05", "0,15", "0,5", "0,51", "1,05"] }
  },
  "m6-teiler": {
    theory: [
      { h: "Teiler und Vielfache", p: "Eine Zahl a ist Teiler von b, wenn b geteilt durch a ohne Rest aufgeht. Die Teiler von 12 sind 1, 2, 3, 4, 6 und 12. Die Vielfachen von 4 sind 4, 8, 12, 16 und so weiter – es gibt unendlich viele." },
      { h: "Teiler finden", p: "Suche Teiler paarweise: 36 ist 1 mal 36, 2 mal 18, 3 mal 12, 4 mal 9 und 6 mal 6. Sobald sich die Paare wiederholen, hast du alle Teiler gefunden. Die Teiler von 36 sind also 1, 2, 3, 4, 6, 9, 12, 18 und 36." },
      { h: "Primfaktorzerlegung", p: "Jede natürliche Zahl größer als 1 lässt sich als Produkt von Primzahlen schreiben: 60 ist 2 mal 2 mal 3 mal 5. Diese Zerlegung ist eindeutig. Mit ihr findest du ggT und kgV besonders schnell." },
      { h: "Das Sieb des Eratosthenes", p: "Schreibe die Zahlen bis 100 auf und streiche die 1. Kreise die 2 ein und streiche alle ihre Vielfachen. Dann kreist du die nächste nicht gestrichene Zahl ein, die 3, und streichst ihre Vielfachen, und so weiter. Übrig bleiben die Primzahlen." },
      { h: "ggT und kgV im Alltag", p: "Den ggT brauchst du zum vollständigen Kürzen. Das kgV hilft beim Hauptnenner und bei Fragen wie dieser: Zwei Busse fahren alle 12 und alle 18 Minuten ab. Wann fahren sie wieder gleichzeitig? Nach dem kgV von 12 und 18, also nach 36 Minuten." }
    ],
    examples: [
      { task: "Bestimme ggT und kgV von 24 und 36.", steps: ["24 = 2 · 2 · 2 · 3", "36 = 2 · 2 · 3 · 3", "ggT: alle gemeinsamen Faktoren: 2 · 2 · 3 = 12", "kgV: jeden Faktor so oft wie höchstens vorkommend: 2 · 2 · 2 · 3 · 3 = 72"], answer: "ggT = 12, kgV = 72" }
    ],
    match: [["teilbar durch 2", "letzte Ziffer gerade"], ["teilbar durch 5", "letzte Ziffer 0 oder 5"], ["teilbar durch 10", "letzte Ziffer 0"], ["teilbar durch 3", "Quersumme durch 3 teilbar"], ["teilbar durch 9", "Quersumme durch 9 teilbar"], ["teilbar durch 4", "letzte zwei Ziffern durch 4 teilbar"]],
    widget: "sieb"
  },
  "m6-koerper": {
    theory: [
      { h: "Körper und ihre Eigenschaften", p: "Körper sind dreidimensional. Ein Quader wird von sechs Rechtecken begrenzt, gegenüberliegende Flächen sind gleich groß. Ein Würfel ist ein besonderer Quader aus sechs gleichen Quadraten. Weitere Körper sind Prisma, Zylinder, Kegel, Pyramide und Kugel." },
      { h: "Netze", p: "Schneidet man einen Quader entlang einiger Kanten auf und klappt ihn flach auseinander, erhält man ein Netz. Für einen Würfel gibt es genau elf verschiedene Netze." },
      { h: "Das Volumen", p: "Das Volumen gibt an, wie viel Raum ein Körper einnimmt, also wie viele Einheitswürfel hineinpassen. Ein Quader mit 4, 3 und 2 Zentimetern enthält 2 Schichten mit je 4 mal 3, also 12 Würfeln. Das sind 24 Kubikzentimeter." },
      { h: "Der Oberflächeninhalt", p: "Der Oberflächeninhalt ist die Summe aller Flächen des Netzes. Beim Quader kommt jedes Rechteck zweimal vor: Grund- und Deckfläche, Vorder- und Rückseite, linke und rechte Seite." },
      { h: "Volumeneinheiten", p: "Die Umrechnungszahl ist 1000: 1 Kubikmeter sind 1000 Kubikdezimeter, 1 Kubikdezimeter sind 1000 Kubikzentimeter. Für Flüssigkeiten nutzt man Liter: 1 Liter ist 1 Kubikdezimeter, 1 Milliliter ist 1 Kubikzentimeter." }
    ],
    examples: [
      { task: "Ein Aquarium ist 60 cm lang, 30 cm breit und 40 cm hoch. Wie viele Liter passen hinein?", steps: ["V = 60 cm · 30 cm · 40 cm = 72.000 cm³", "1.000 cm³ = 1 dm³ = 1 l", "72.000 cm³ = 72 dm³"], answer: "72 Liter" }
    ],
    match: [["Würfel", "6 gleiche Quadrate"], ["Quader", "6 Rechtecke"], ["Volumen Quader", "V = a · b · c"], ["Oberfläche Würfel", "O = 6 · a · a"], ["1 l", "1 dm³"], ["1 ml", "1 cm³"]],
    widget: "quader"
  },
  "m6-winkel": {
    theory: [
      { h: "Was ist ein Winkel?", p: "Ein Winkel entsteht, wenn zwei Strahlen von einem gemeinsamen Punkt ausgehen. Die Strahlen heißen Schenkel, der Punkt heißt Scheitelpunkt. Winkel bezeichnet man mit griechischen Buchstaben: Alpha, Beta, Gamma und Delta." },
      { h: "Messen mit dem Geodreieck", p: "Lege den Nullpunkt des Geodreiecks genau auf den Scheitelpunkt und die Grundlinie auf einen Schenkel. Lies am anderen Schenkel ab. Achte auf die richtige Skala – innen und außen laufen die Zahlen in entgegengesetzte Richtungen." },
      { h: "Überstumpfe Winkel", p: "Ein überstumpfer Winkel ist größer als 180 Grad. Du misst den kleineren Winkel, der ihn zu 360 Grad ergänzt, und ziehst ihn ab. Misst der kleine Winkel 120 Grad, so hat der überstumpfe 360 minus 120, also 240 Grad." },
      { h: "Winkel an Geradenkreuzungen", p: "Schneiden sich zwei Geraden, entstehen vier Winkel. Nebenwinkel liegen nebeneinander und ergeben zusammen 180 Grad. Scheitelwinkel liegen sich gegenüber und sind gleich groß." },
      { h: "Die Winkelsumme", p: "Im Dreieck beträgt die Summe der Innenwinkel 180 Grad, im Viereck 360 Grad. Du kannst das prüfen: Reiße die drei Ecken eines Papierdreiecks ab und lege sie aneinander – sie bilden einen gestreckten Winkel." }
    ],
    examples: [
      { task: "Zwei Geraden schneiden sich, ein Winkel misst 65°. Wie groß sind die anderen drei?", steps: ["Nebenwinkel: 180° − 65° = 115°", "Scheitelwinkel von 65°: ebenfalls 65°", "Scheitelwinkel von 115°: ebenfalls 115°"], answer: "65°, 115°, 65°, 115°" }
    ],
    match: [["spitzer Winkel", "35°"], ["rechter Winkel", "90°"], ["stumpfer Winkel", "130°"], ["gestreckter Winkel", "180°"], ["überstumpfer Winkel", "250°"], ["Vollwinkel", "360°"]],
    widget: "winkel"
  },

  /* ================= BIOLOGIE ================= */
  "b5-leben": {
    theory: [
      { h: "Was ist Biologie?", p: "Biologie ist die Wissenschaft vom Leben. Biologen erforschen Pflanzen, Tiere, Pilze, Bakterien und den Menschen. Sie beobachten, vergleichen, stellen Vermutungen auf und überprüfen sie mit Experimenten." },
      { h: "Die Kennzeichen genauer", p: "Bewegung: Auch Pflanzen bewegen sich, etwa wenn sich Blüten öffnen. Stoffwechsel: Lebewesen nehmen Stoffe auf, wandeln sie um und geben Abfallstoffe ab. Reizbarkeit: Sie reagieren auf Licht, Wärme oder Berührung. Wachstum und Entwicklung: Aus einem Samen wird eine Pflanze. Fortpflanzung: Sie bringen Nachkommen hervor." },
      { h: "Arbeiten mit dem Mikroskop", p: "Mit dem Lichtmikroskop siehst du Dinge, die für das bloße Auge zu klein sind. Beginne immer mit der kleinsten Vergrößerung. Stelle mit dem Grobtrieb grob und mit dem Feintrieb scharf. Das Objekt liegt auf einem Objektträger und wird mit einem Deckgläschen abgedeckt." },
      { h: "Pflanzenzelle und Tierzelle", p: "Beide Zellen haben Zellkern, Zellplasma und Zellmembran. Pflanzenzellen haben zusätzlich eine feste Zellwand, Chloroplasten und eine große Vakuole. Darum sehen Pflanzenzellen oft eckig aus, Tierzellen eher rundlich." },
      { h: "Einzeller und Vielzeller", p: "Manche Lebewesen bestehen nur aus einer einzigen Zelle, etwa das Pantoffeltierchen. Der Mensch besteht dagegen aus vielen Billionen Zellen, die verschiedene Aufgaben haben: Nervenzellen, Muskelzellen oder Blutzellen." }
    ],
    examples: [
      { task: "Ist eine Kerzenflamme ein Lebewesen?", steps: ["Bewegung: Die Flamme flackert – scheinbar ja.", "Stoffwechsel: Sie verbraucht Wachs und Sauerstoff – scheinbar ja.", "Wachstum: Sie kann größer werden – scheinbar ja.", "Aber: Sie besteht nicht aus Zellen und bringt keine Nachkommen hervor."], answer: "Nein – sie erfüllt nicht alle Kennzeichen des Lebendigen." }
    ],
    match: [["Zellkern", "Steuerzentrale"], ["Zellwand", "gibt Festigkeit"], ["Chloroplast", "Fotosynthese"], ["Vakuole", "Zellsaftraum"], ["Zellmembran", "dünne Hülle"], ["Okular", "Linse am Auge"]],
    order: { prompt: "So arbeitest du mit dem Mikroskop. Ordne die Schritte.", items: ["Kleinstes Objektiv einstellen", "Objektträger auflegen und festklemmen", "Mit dem Grobtrieb grob einstellen", "Mit dem Feintrieb scharf stellen", "Erst dann stärker vergrößern"] }
  },
  "b5-pflanzen": {
    theory: [
      { h: "Bau einer Samenpflanze", p: "Samenpflanzen bestehen aus Wurzel, Sprossachse und Blättern. Die Wurzel verankert die Pflanze und nimmt Wasser und Mineralstoffe auf. Die Sprossachse trägt Blätter und Blüten und leitet Wasser nach oben und Nährstoffe in die anderen Teile. In den Blättern findet die Fotosynthese statt." },
      { h: "Die Fotosynthese", p: "Pflanzen ernähren sich selbst. In den Chloroplasten nutzen sie Lichtenergie, um aus Wasser und Kohlenstoffdioxid Traubenzucker herzustellen. Dabei entsteht Sauerstoff. Fast alles Leben auf der Erde hängt von diesem Vorgang ab." },
      { h: "Von der Blüte zur Frucht", p: "Bei der Bestäubung gelangt Pollen auf die Narbe. Ein Pollenschlauch wächst durch den Griffel zur Samenanlage im Fruchtknoten. Bei der Befruchtung verschmelzen Eizelle und Spermazelle. Aus der Samenanlage wird der Samen, aus dem Fruchtknoten die Frucht." },
      { h: "Verbreitung von Samen", p: "Pflanzen können nicht laufen, darum verbreiten sie ihre Samen auf andere Weise: Flugfrüchte mit dem Wind, wie Löwenzahn und Ahorn. Klettfrüchte im Fell von Tieren, wie die Klette. Lockfrüchte, die Tiere fressen, wie die Kirsche. Dazu kommen Schleuderfrüchte wie das Springkraut und Schwimmfrüchte wie die Kokosnuss." },
      { h: "Die Keimung", p: "Ein Samen keimt, wenn er Wasser, Wärme und Sauerstoff bekommt. Licht braucht er zum Keimen meist nicht, die junge Pflanze danach aber sehr wohl. Der Keimling ernährt sich zunächst von den Nährstoffen, die im Samen gespeichert sind." }
    ],
    examples: [
      { task: "Wie wird aus einer Kirschblüte eine Kirsche?", steps: ["Eine Biene bringt Pollen einer anderen Kirschblüte auf die Narbe – Bestäubung.", "Der Pollenschlauch wächst durch den Griffel zur Samenanlage.", "Spermazelle und Eizelle verschmelzen – Befruchtung.", "Die Samenanlage wird zum Kern, der Fruchtknoten zum Fruchtfleisch."], answer: "Bestäubung → Befruchtung → Samen und Frucht" }
    ],
    match: [["Wurzel", "Wasseraufnahme"], ["Sprossachse", "Transport"], ["Laubblatt", "Fotosynthese"], ["Staubblatt", "bildet Pollen"], ["Narbe", "fängt Pollen auf"], ["Fruchtknoten", "wird zur Frucht"]],
    order: { prompt: "Ordne die Vorgänge in der richtigen Reihenfolge.", items: ["Bestäubung", "Pollenschlauch wächst", "Befruchtung", "Samen und Frucht entstehen", "Keimung"] }
  },
  "b5-wirbeltiere": {
    theory: [
      { h: "Wechselwarm und gleichwarm", p: "Fische, Amphibien und Reptilien sind wechselwarm: Ihre Körpertemperatur passt sich der Umgebung an. Im Winter fallen viele in eine Kältestarre. Vögel und Säugetiere sind gleichwarm. Sie halten ihre Temperatur mit Federn, Fell oder Fett, brauchen dafür aber viel Nahrung." },
      { h: "Angepasst an den Lebensraum", p: "Fische haben einen stromlinienförmigen Körper und eine Schwimmblase. Maulwürfe haben Grabschaufeln, Vögel einen leichten Körper und Flügel. Solche Merkmale, die zum Lebensraum passen, nennt man Angepasstheiten." },
      { h: "Fortpflanzung", p: "Die meisten Fische und Amphibien legen ihre Eier ins Wasser, wo sie außerhalb des Körpers befruchtet werden. Reptilien und Vögel legen Eier mit fester Schale an Land. Säugetiere bringen meist lebende Junge zur Welt und säugen sie mit Milch." },
      { h: "Haustiere und Nutztiere", p: "Hund und Katze sind Haustiere, Rind, Schwein und Huhn Nutztiere. Der Hund stammt vom Wolf ab und ist ein Hetzjäger, die Katze ist ein Schleichjäger. Beide haben ein Fleischfressergebiss. Das Rind ist ein Pflanzenfresser und Wiederkäuer mit einem Magen aus vier Abschnitten." },
      { h: "Artenschutz", p: "Viele Wirbeltiere sind gefährdet, weil ihre Lebensräume zerstört werden. Kröten und Frösche wandern im Frühjahr zu ihren Laichgewässern. An Straßen helfen Krötenzäune, damit sie nicht überfahren werden." }
    ],
    examples: [
      { task: "Zu welcher Klasse gehört der Pinguin?", steps: ["Er hat Federn, auch wenn sie kurz und dicht sind.", "Er legt Eier mit Kalkschale.", "Er ist gleichwarm und atmet mit Lungen.", "Er kann nicht fliegen, seine Flügel sind zu Flossen umgebildet."], answer: "Er ist ein Vogel." }
    ],
    match: [["Forelle", "Fisch"], ["Grasfrosch", "Amphibie"], ["Kreuzotter", "Reptil"], ["Amsel", "Vogel"], ["Delfin", "Säugetier"]],
    order: { prompt: "Ordne die Entwicklung des Frosches.", items: ["Laich (Eier)", "Kaulquappe mit Außenkiemen", "Kaulquappe mit Hinterbeinen", "Jungfrosch mit Schwanzrest", "Frosch"] }
  },
  "b6-mensch": {
    theory: [
      { h: "Das Skelett", p: "Das Skelett stützt den Körper, schützt die Organe – der Schädel das Gehirn, der Brustkorb Herz und Lunge – und ermöglicht zusammen mit den Muskeln die Bewegung. Die Wirbelsäule ist doppelt S-förmig gebogen und federt Stöße ab." },
      { h: "Gelenke", p: "Gelenke verbinden Knochen beweglich. Ein Gelenk besteht aus Gelenkkopf und Gelenkpfanne, die mit Knorpel überzogen sind, und ist von einer Gelenkkapsel mit Gelenkschmiere umgeben. Kugelgelenke bewegen sich in alle Richtungen, Scharniergelenke nur in einer Ebene." },
      { h: "Gesunde Ernährung", p: "Der Körper braucht Kohlenhydrate und Fette als Energie, Eiweiße als Baustoffe sowie Vitamine, Mineralstoffe, Ballaststoffe und Wasser. Iss abwechslungsreich, viel Obst und Gemüse, und trinke vor allem Wasser." },
      { h: "Der Weg der Nahrung", p: "Im Mund wird die Nahrung zerkleinert und eingespeichelt. Die Speiseröhre transportiert sie in den Magen, wo Magensaft Eiweiße zerlegt. Im Dünndarm werden die Nährstoffe vollständig zerlegt und über die Darmzotten ins Blut aufgenommen. Der Dickdarm entzieht dem Rest Wasser." },
      { h: "Atmung und Blutkreislauf", p: "Beim Einatmen gelangt Luft über Nase, Luftröhre und Bronchien in die Lungenbläschen. Dort geht Sauerstoff ins Blut über, Kohlenstoffdioxid wird abgegeben. Das Herz pumpt das Blut durch zwei Kreisläufe: den Lungenkreislauf und den Körperkreislauf. Arterien führen vom Herzen weg, Venen zum Herzen hin." }
    ],
    examples: [
      { task: "Was passiert mit einem Bissen Brot?", steps: ["Mund: Die Zähne zerkleinern, der Speichel beginnt Stärke zu zerlegen – nach langem Kauen schmeckt Brot süß.", "Speiseröhre: Muskeln schieben den Bissen in den Magen.", "Magen: Der Brei wird durchmischt.", "Dünndarm: Stärke wird zu Traubenzucker zerlegt und ins Blut aufgenommen.", "Dickdarm: Wasser wird entzogen, Reste werden ausgeschieden."], answer: "Mund → Speiseröhre → Magen → Dünndarm → Dickdarm" }
    ],
    match: [["Schädel", "schützt das Gehirn"], ["Brustkorb", "schützt Herz und Lunge"], ["Kugelgelenk", "Schulter"], ["Scharniergelenk", "Knie"], ["Bizeps", "beugt den Arm"], ["Trizeps", "streckt den Arm"]],
    order: { prompt: "Ordne den Weg der Nahrung.", items: ["Mund", "Speiseröhre", "Magen", "Dünndarm", "Dickdarm"] }
  },
  "b6-wirbellose": {
    theory: [
      { h: "Vielfalt der Wirbellosen", p: "Die allermeisten Tierarten haben keine Wirbelsäule, weit über neun Zehntel. Dazu gehören Insekten, Spinnen, Krebse, Schnecken, Würmer und Quallen. Die Insekten sind die artenreichste Tiergruppe der Erde." },
      { h: "Das Außenskelett", p: "Insekten haben kein inneres Skelett, sondern einen harten Panzer aus Chitin. Er schützt und stützt, wächst aber nicht mit. Deshalb müssen sich die Larven mehrmals häuten." },
      { h: "Sinne der Insekten", p: "Mit den Facettenaugen sehen Insekten Bewegungen besonders gut. Bienen können ultraviolettes Licht sehen, das für uns unsichtbar ist. Mit den Fühlern riechen und tasten Insekten." },
      { h: "Der Bienenstaat", p: "Ein Bienenvolk hat im Sommer oft 40.000 bis 60.000 Bienen. Die Königin legt die Eier. Arbeiterinnen haben im Laufe ihres Lebens verschiedene Aufgaben: Zellen putzen, Larven füttern, Waben bauen, Wache halten und Nektar sammeln. Mit dem Schwänzeltanz zeigen sie anderen Bienen, wo es Futter gibt." },
      { h: "Insekten sind wichtig", p: "Insekten bestäuben viele Blüten, darunter die Blüten der Obstbäume. Sie sind Nahrung für Vögel und andere Tiere und zersetzen tote Pflanzen und Tiere. Blühwiesen und Insektenhotels helfen ihnen." }
    ],
    examples: [
      { task: "Ist der Hundertfüßer ein Insekt?", steps: ["Insekten haben genau 6 Beine.", "Ein Hundertfüßer hat viel mehr Beine.", "Sein Körper ist nicht in Kopf, Brust und Hinterleib gegliedert."], answer: "Nein. Wie die Insekten ist er ein Gliederfüßer, aber kein Insekt." }
    ],
    match: [["Insekt", "6 Beine"], ["Spinne", "8 Beine"], ["Tracheen", "Atmung"], ["Chitin", "Außenskelett"], ["Fühler", "Riechen und Tasten"], ["Facettenauge", "viele Einzelaugen"]],
    order: { prompt: "Ordne die Entwicklung des Marienkäfers.", items: ["Ei", "Larve", "Puppe", "Käfer"] }
  },
  "b6-oekologie": {
    theory: [
      { h: "Was ist ein Ökosystem?", p: "Ein Ökosystem besteht aus einem Lebensraum und allen Lebewesen darin. Den Lebensraum nennt man Biotop, die Lebewesen bilden eine Lebensgemeinschaft. Zum Lebensraum gehören unbelebte Faktoren wie Licht, Wasser, Temperatur und Boden." },
      { h: "Licht im Wald", p: "Die Baumschicht fängt viel Licht ab. Deshalb blühen viele Frühblüher wie Buschwindröschen und Scharbockskraut schon im zeitigen Frühjahr, bevor die Bäume Blätter tragen." },
      { h: "Der Kreislauf der Stoffe", p: "Pflanzen bauen Nährstoffe auf, Tiere fressen Pflanzen oder andere Tiere, und Destruenten zersetzen die toten Reste wieder zu Mineralstoffen. Diese nehmen die Pflanzen erneut auf. So entsteht ein Kreislauf ohne Abfall." },
      { h: "Der Wald ist nützlich", p: "Wälder liefern Holz und Sauerstoff, speichern Wasser und Kohlenstoff, filtern Staub aus der Luft und bieten Erholung. Sie sind Lebensraum für sehr viele Tiere und Pflanzen." }
    ],
    examples: [
      { task: "Was passiert, wenn in einem Wald alle Füchse verschwinden?", steps: ["Füchse fressen Mäuse.", "Ohne Füchse vermehren sich die Mäuse stärker.", "Mehr Mäuse fressen mehr Samen und Wurzeln.", "Andere Mäusejäger wie Eulen finden mehr Nahrung."], answer: "Das Gleichgewicht verschiebt sich, denn alle Glieder eines Nahrungsnetzes hängen zusammen." }
    ],
    match: [["Produzent", "Buche"], ["Pflanzenfresser", "Reh"], ["Fleischfresser", "Fuchs"], ["Destruent", "Pilz"], ["Frühblüher", "Buschwindröschen"], ["Strauchschicht", "Holunder"]],
    order: { prompt: "Ordne die Stockwerke des Waldes von unten nach oben.", items: ["Wurzelschicht", "Moosschicht", "Krautschicht", "Strauchschicht", "Baumschicht"] }
  },

  /* ================= GESCHICHTE ================= */
  "g5-zeit": {
    theory: [
      { h: "Warum Geschichte?", p: "Geschichte erzählt, wie Menschen früher gelebt haben und wie sich die Welt verändert hat. Vieles, was für uns heute selbstverständlich ist, zum Beispiel Schrift, Städte und Gesetze, hat eine lange Vorgeschichte." },
      { h: "Quellen und Darstellungen", p: "Quellen stammen aus der Zeit, um die es geht. Darstellungen haben spätere Menschen verfasst, zum Beispiel ein Schulbuchtext oder ein Film über die Römer. Historiker prüfen Quellen kritisch: Wer hat sie gemacht, wann und warum?" },
      { h: "Der Zeitstrahl", p: "Auf einem Zeitstrahl ordnest du Ereignisse. Wähle einen passenden Maßstab, zum Beispiel 1 Zentimeter für 100 Jahre. Links stehen frühere, rechts spätere Ereignisse. Christi Geburt ist der Wendepunkt zwischen vor und nach Christus." },
      { h: "Epochen", p: "Historiker teilen die Geschichte in Epochen ein: Urgeschichte, Antike, Mittelalter und Neuzeit. Die Grenzen sind fließend. Die Antike endet ungefähr mit dem Ende des Weströmischen Reiches im Jahr 476 nach Christus." },
      { h: "Andere Kalender", p: "Nicht alle Kulturen zählen ab Christi Geburt. Die Römer zählten die Jahre ab der Gründung Roms, die islamische Zeitrechnung beginnt im Jahr 622 nach Christus." }
    ],
    examples: [
      { task: "Wie viele Jahre liegen zwischen 1492 und 2025?", steps: ["Beide Jahre liegen nach Christi Geburt.", "Spätere minus frühere Jahreszahl: 2025 − 1492", "= 533"], answer: "533 Jahre" },
      { task: "Wie viele Jahre liegen zwischen 753 v. Chr. und 476 n. Chr.?", steps: ["Von 753 v. Chr. bis Christi Geburt: 753 Jahre", "Bis 476 n. Chr. kommen 476 Jahre dazu: 753 + 476 = 1.229", "Weil es kein Jahr 0 gibt, sind es genau gerechnet 1.228 Jahre."], answer: "1.228 Jahre (ungefähr 1.230)" }
    ],
    match: [["Sachquelle", "Faustkeil"], ["Schriftquelle", "Urkunde"], ["Bildquelle", "Höhlenmalerei"], ["mündliche Quelle", "Interview mit der Oma"], ["Darstellung", "Schulbuchtext"], ["Archäologe", "gräbt Funde aus"]],
    order: { prompt: "Ordne die Ereignisse vom ältesten zum jüngsten.", items: ["Bau der Cheops-Pyramide", "Erste Olympische Spiele", "Gründung Roms (Sage)", "Ermordung Caesars", "Ende des Weströmischen Reiches"] }
  },
  "g5-urzeit": {
    theory: [
      { h: "Die Entwicklung des Menschen", p: "Die frühesten Vorfahren des Menschen lebten vor mehreren Millionen Jahren in Afrika. Der heutige Mensch, Homo sapiens, entstand vor etwa 300.000 Jahren ebenfalls in Afrika und breitete sich von dort über die Erde aus. In Europa lebte zuvor der Neandertaler." },
      { h: "Leben in der Altsteinzeit", p: "Die Menschen lebten in kleinen Gruppen. Sie jagten Rentiere, Mammuts und Wildpferde und sammelten Beeren, Pilze und Wurzeln. Sie wohnten in Zelten aus Fellen oder unter Felsdächern und nutzten jeden Teil eines Tieres: Fleisch zum Essen, Fell für Kleidung, Knochen für Werkzeuge." },
      { h: "Die Eiszeiten", p: "Während der Altsteinzeit war es in Europa zeitweise sehr kalt. Gletscher bedeckten große Teile Nordeuropas, auch Teile Norddeutschlands. Die Menschen passten sich mit Feuer, warmer Kleidung und Behausungen an." },
      { h: "Die Jungsteinzeit verändert alles", p: "Vor etwa 12.000 Jahren begannen Menschen im Vorderen Orient, Getreide anzubauen und Tiere zu halten. In Mitteleuropa kam diese Lebensweise vor rund 7.500 Jahren an. Mit dem Ackerbau entstanden Vorräte, Dörfer mit Langhäusern, Arbeitsteilung und Eigentum." },
      { h: "Metalle", p: "Zuerst verarbeiteten die Menschen Kupfer, dann Bronze und später Eisen. Metallwerkzeuge waren haltbarer als Werkzeuge aus Stein. Für den Handel mit Kupfer und Zinn entstanden weite Handelswege, und Handwerker wie Schmiede spezialisierten sich." }
    ],
    examples: [
      { task: "Warum wurden die Menschen in der Jungsteinzeit sesshaft?", steps: ["Felder müssen gesät, gepflegt und abgeerntet werden.", "Dafür muss man am selben Ort bleiben.", "Vorräte und Tiere brauchen Häuser und Ställe."], answer: "Wegen Ackerbau und Viehzucht." }
    ],
    match: [["Faustkeil", "Altsteinzeit"], ["Ackerbau", "Jungsteinzeit"], ["Bronze", "Kupfer und Zinn"], ["Ötzi", "Gletschermumie"], ["Nomaden", "ohne festen Wohnsitz"], ["Langhaus", "Wohnhaus der Jungsteinzeit"]],
    order: { prompt: "Ordne die Zeitalter vom ältesten zum jüngsten.", items: ["Altsteinzeit", "Jungsteinzeit", "Bronzezeit", "Eisenzeit"] }
  },
  "g5-aegypten": {
    theory: [
      { h: "Ein Staat entsteht", p: "Um die Bewässerung zu organisieren, Vorräte zu verwalten und Streit zu schlichten, brauchten die Menschen am Nil eine feste Ordnung. Um 3000 vor Christus wurden Ober- und Unterägypten zu einem Reich vereint, an dessen Spitze der Pharao stand." },
      { h: "Schreiber und Beamte", p: "Beamte zogen Steuern ein, meist in Form von Getreide, und verwalteten die Vorräte in Speichern. Schreiber waren hoch angesehen, denn nur wenige Menschen konnten lesen und schreiben. Mit dem Nilometer maßen sie den Wasserstand des Nils, um die Ernte vorherzusagen." },
      { h: "Das Leben der Bauern", p: "Die meisten Ägypter waren Bauern. Während der Überschwemmung konnten sie nicht auf den Feldern arbeiten und halfen bei großen Bauprojekten. Danach säten sie Weizen und Gerste. Einen Teil der Ernte mussten sie abgeben." },
      { h: "Götter und Jenseits", p: "Die Ägypter verehrten viele Götter, etwa den Sonnengott Re, Osiris, den Herrscher des Totenreichs, und Anubis mit dem Schakalkopf. Nach ihrem Glauben wurde im Totengericht das Herz eines Verstorbenen gegen eine Feder aufgewogen." },
      { h: "Das Grab des Tutanchamun", p: "1922 entdeckte der Archäologe Howard Carter im Tal der Könige das fast unberührte Grab des jungen Pharaos Tutanchamun. Seine goldene Totenmaske ist heute weltberühmt." }
    ],
    examples: [
      { task: "Warum konnte gerade am Nil eine Hochkultur entstehen?", steps: ["Die Nilflut brachte Wasser und fruchtbaren Schlamm.", "Gute Ernten erzeugten Überschüsse.", "Vorräte mussten verwaltet werden – Schrift und Beamte entstanden.", "Ein mächtiger Herrscher organisierte große Bauprojekte."], answer: "Fruchtbares Land, Überschüsse, Verwaltung mit Schrift und eine zentrale Herrschaft." }
    ],
    match: [["Pharao", "Gottkönig"], ["Hieroglyphen", "Bilderschrift"], ["Papyrus", "Schreibmaterial"], ["Anubis", "Gott mit Schakalkopf"], ["Nilometer", "misst den Wasserstand"], ["Tutanchamun", "Grab 1922 entdeckt"]],
    order: { prompt: "Ordne die ägyptische Gesellschaft von oben nach unten.", items: ["Pharao", "Beamte und Priester", "Schreiber", "Handwerker und Händler", "Bauern"] }
  },
  "g6-griechenland": {
    theory: [
      { h: "Land und Meer", p: "Griechenland ist gebirgig, mit vielen Inseln und kleinen fruchtbaren Ebenen. Darum entstanden viele unabhängige Stadtstaaten. Das Meer verband sie: Die Griechen trieben Handel und gründeten Kolonien rund um das Mittelmeer und am Schwarzen Meer." },
      { h: "Was alle Griechen verband", p: "Obwohl die Stadtstaaten oft miteinander stritten, fühlten sich die Griechen als ein Volk. Sie sprachen dieselbe Sprache, verehrten dieselben Götter, trafen sich bei den Olympischen Spielen und befragten das Orakel von Delphi. Alle anderen Völker nannten sie Barbaren." },
      { h: "Die Demokratie in Athen", p: "Im 5. Jahrhundert vor Christus entschied in Athen die Volksversammlung über Krieg und Frieden und über Gesetze. Viele Ämter wurden durch das Los vergeben. Mit dem Scherbengericht konnten die Bürger einen Politiker für zehn Jahre verbannen." },
      { h: "Kunst und Wissenschaft", p: "Die Griechen erfanden das Theater mit Tragödie und Komödie. Philosophen wie Sokrates, Platon und Aristoteles dachten über die Welt nach, Pythagoras und Euklid prägten die Mathematik. Viele unserer Wörter stammen aus dem Griechischen: Demokratie, Theater, Mathematik." },
      { h: "Alexander der Große", p: "Der makedonische König Alexander eroberte im 4. Jahrhundert vor Christus ein riesiges Reich bis nach Indien. Dadurch verbreitete sich die griechische Kultur im ganzen Osten. Diese Zeit nennt man Hellenismus." }
    ],
    examples: [
      { task: "Vergleiche Athen und Sparta.", steps: ["Athen: Demokratie, Handel, Kunst und Philosophie.", "Sparta: zwei Könige und ein Ältestenrat, strenge militärische Erziehung.", "Gemeinsam: griechische Stadtstaaten mit gleichen Göttern, gemeinsamer Kampf gegen die Perser."], answer: "Athen setzte auf Mitbestimmung und Kultur, Sparta auf Militär und Disziplin." }
    ],
    match: [["Zeus", "Göttervater"], ["Poseidon", "Gott des Meeres"], ["Athene", "Göttin der Weisheit"], ["Polis", "Stadtstaat"], ["Agora", "Marktplatz"], ["Akropolis", "Burgberg Athens"]],
    order: { prompt: "Ordne die Ereignisse zeitlich.", items: ["Erste Olympische Spiele", "Schlacht bei Marathon", "Blütezeit der Demokratie in Athen", "Feldzug Alexanders des Großen"] }
  },
  "g6-rom": {
    theory: [
      { h: "Vom Dorf zum Weltreich", p: "Rom war anfangs ein kleines Dorf am Tiber. Nach und nach eroberten die Römer ganz Italien und schließlich alle Länder rund um das Mittelmeer, das sie mare nostrum nannten, unser Meer. Um 117 nach Christus hatte das Reich seine größte Ausdehnung." },
      { h: "Patrizier und Plebejer", p: "In der Republik gab es reiche Adlige, die Patrizier, und das einfache Volk, die Plebejer. Die Plebejer kämpften lange um mehr Rechte und erreichten schließlich, dass auch sie hohe Ämter übernehmen durften. Sklaven hatten keine Rechte." },
      { h: "Leben in der Stadt Rom", p: "In der Kaiserzeit hatte Rom vermutlich rund eine Million Einwohner. Reiche lebten in Stadthäusern mit Innenhof, die meisten Menschen in engen Mietshäusern. Auf dem Forum traf man sich, in den Thermen badete man, und im Kolosseum fanden Gladiatorenkämpfe statt." },
      { h: "Römer in Germanien", p: "Römische Truppen sicherten die Grenze an Rhein und Donau und am Limes. Aus römischen Lagern entstanden Städte wie Köln, Trier, Mainz und Regensburg. Die Germanen übernahmen römische Waren, Techniken und Wörter: Mauer kommt von murus, Fenster von fenestra, Wein von vinum." },
      { h: "Christentum und Ende des Reiches", p: "Christen wurden zunächst verfolgt. Unter Kaiser Konstantin wurde das Christentum erlaubt und später Staatsreligion. 395 nach Christus wurde das Reich geteilt. Westrom ging 476 unter, Ostrom bestand noch bis 1453." }
    ],
    examples: [
      { task: "Woher kommt das Wort „Fenster“?", steps: ["Die Germanen kannten keine Fenster mit Glas.", "Die Römer nannten die Öffnung „fenestra“.", "Mit der Sache übernahmen die Germanen auch das Wort."], answer: "vom lateinischen Wort „fenestra“" }
    ],
    match: [["Senat", "Rat erfahrener Politiker"], ["Konsul", "höchster Beamter der Republik"], ["Legion", "Truppeneinheit"], ["Forum", "Marktplatz und Zentrum"], ["Thermen", "öffentliche Bäder"], ["Kolosseum", "Arena für Spiele"]],
    order: { prompt: "Ordne die Ereignisse zeitlich.", items: ["Gründung Roms (Sage)", "Ermordung Caesars", "Augustus wird Kaiser", "Varusschlacht", "Ende des Weströmischen Reiches"] }
  },

  /* ================= GEOGRAFIE ================= */
  "geo5-orient": {
    theory: [
      { h: "Der Globus", p: "Der Globus ist ein verkleinertes Modell der Erde. Er zeigt Formen und Größen richtig. Karten sind dagegen flach. Deshalb sind Flächen auf Weltkarten immer etwas verzerrt – Grönland wirkt zum Beispiel oft viel zu groß." },
      { h: "Breitenkreise", p: "Breitenkreise verlaufen parallel zum Äquator. Vom Äquator aus zählt man nach Norden bis 90 Grad nördlicher Breite, das ist der Nordpol, und nach Süden bis 90 Grad südlicher Breite, das ist der Südpol. Wichtige Breitenkreise sind die Wendekreise und die Polarkreise." },
      { h: "Längenhalbkreise", p: "Längenhalbkreise verlaufen vom Nordpol zum Südpol. Vom Nullmeridian aus zählt man 180 Grad nach Osten und 180 Grad nach Westen. Mit Breite und Länge lässt sich jeder Ort genau angeben: Dresden liegt bei etwa 51 Grad Nord und 14 Grad Ost." },
      { h: "Karten lesen", p: "Eine Karte hat eine Legende, die die Kartenzeichen erklärt, und einen Maßstab. Oben ist meist Norden. Physische Karten zeigen mit Farben die Höhen: Grün für Tiefland, Gelb und Braun für Bergland und Gebirge, Blau für Gewässer." },
      { h: "Himmelsrichtungen bestimmen", p: "Mittags steht die Sonne bei uns im Süden. Die Nadel eines Kompasses zeigt nach Norden. Ein Merkspruch für die Reihenfolge im Uhrzeigersinn: Nie ohne Seife waschen – Nord, Ost, Süd, West." }
    ],
    examples: [
      { task: "Maßstab 1 : 50.000 – zwei Orte sind auf der Karte 6 cm voneinander entfernt. Wie weit ist das wirklich?", steps: ["1 cm auf der Karte = 50.000 cm in Wirklichkeit", "50.000 cm = 500 m", "6 · 500 m = 3.000 m"], answer: "3 km" }
    ],
    match: [["Äquator", "0° Breite"], ["Nordpol", "90° Nord"], ["Nullmeridian", "0° Länge"], ["Pazifik", "größter Ozean"], ["Asien", "größter Kontinent"], ["Legende", "erklärt die Kartenzeichen"]],
    order: { prompt: "Ordne die Kontinente nach ihrer Fläche (größter zuerst).", items: ["Asien", "Afrika", "Nordamerika", "Südamerika", "Antarktika", "Europa", "Australien"] }
  },
  "geo5-deutschland": {
    theory: [
      { h: "Lage in Europa", p: "Deutschland liegt in der Mitte Europas. Es grenzt an neun Nachbarstaaten und im Norden an Nordsee und Ostsee. Von Norden nach Süden misst es etwa 880 Kilometer." },
      { h: "Das Norddeutsche Tiefland", p: "Das Tiefland wurde von den Eiszeiten geformt. Gletscher hinterließen Hügel, Seen und Sandflächen. Typisch sind weite Felder, Moore und Heiden wie die Lüneburger Heide. An der Nordseeküste liegt das Wattenmeer, an der Ostsee gibt es Bodden und Steilküsten." },
      { h: "Das Mittelgebirgsland", p: "Zu den Mittelgebirgen zählen Harz, Thüringer Wald, Erzgebirge, Schwarzwald und viele mehr. Sie sind meist bewaldet und zwischen 500 und 1500 Meter hoch. Der höchste Mittelgebirgsgipfel Deutschlands ist der Feldberg im Schwarzwald mit 1493 Metern." },
      { h: "Alpenvorland und Alpen", p: "Das Alpenvorland ist hügelig und hat große Seen wie den Chiemsee. Daran schließen sich die Alpen an, ein Hochgebirge mit steilen Gipfeln, Gletschern und tiefen Tälern. Nur ein kleiner Teil der Alpen gehört zu Deutschland." },
      { h: "Flüsse und Kanäle", p: "Rhein, Elbe und Weser fließen in die Nordsee, die Oder in die Ostsee und die Donau ins Schwarze Meer. Flüsse und Kanäle sind wichtige Verkehrswege für Schiffe. Der größte deutsche Binnenhafen ist Duisburg." }
    ],
    examples: [
      { task: "Welche Großlandschaften durchquerst du auf einer Reise von Hamburg nach München?", steps: ["Hamburg liegt im Norddeutschen Tiefland.", "Danach geht es durch das Mittelgebirgsland.", "München liegt im Alpenvorland – bei klarem Wetter sieht man die Alpen."], answer: "Tiefland → Mittelgebirgsland → Alpenvorland" }
    ],
    match: [["Zugspitze", "höchster Berg"], ["Rügen", "größte Insel"], ["Müritz", "größter See ganz in Deutschland"], ["Berlin", "Hauptstadt"], ["Wattenmeer", "Nordseeküste"], ["Feldberg", "Schwarzwald"]],
    order: { prompt: "Ordne die Großlandschaften von Nord nach Süd.", items: ["Norddeutsches Tiefland", "Mittelgebirgsland", "Alpenvorland", "Alpen"] }
  },
  "geo5-sachsen": {
    theory: [
      { h: "Lage und Gliederung", p: "Sachsen liegt im Osten Deutschlands und hat rund vier Millionen Einwohner. Es ist in zehn Landkreise und drei kreisfreie Städte gegliedert: Dresden, Leipzig und Chemnitz." },
      { h: "Landschaften", p: "Im Süden steigt das Land zum Erzgebirge und zum Vogtland an. Nach Norden folgen das Erzgebirgsvorland und das Sächsische Hügelland, ganz im Norden das flache Land um Leipzig und die Lausitz. Im Osten liegen das Elbsandsteingebirge und das Zittauer Gebirge." },
      { h: "Wirtschaft", p: "Früher prägten Bergbau und Textilindustrie Sachsen. Heute sind Autobau, zum Beispiel in Zwickau und Leipzig, und Mikroelektronik rund um Dresden wichtig, dazu der Tourismus. In der Lausitz wird Braunkohle im Tagebau gefördert. Aus alten Tagebauen werden Seen, so entsteht das Lausitzer Seenland." },
      { h: "Montanregion Erzgebirge", p: "Über 800 Jahre Bergbau haben das Erzgebirge geprägt. Seit 2019 gehört die Montanregion Erzgebirge zum UNESCO-Welterbe. Viele Bergmannstraditionen leben in der Weihnachtszeit weiter, etwa Schwibbögen und Bergparaden." },
      { h: "Dresden und Leipzig", p: "Die Landeshauptstadt Dresden ist bekannt für die Frauenkirche, den Zwinger und die Semperoper. Leipzig ist eine alte Messe- und Handelsstadt. 1989 fanden hier die Montagsdemonstrationen statt, die zur Friedlichen Revolution beitrugen." }
    ],
    examples: [
      { task: "Eine Radtour an der Elbe von Bad Schandau nach Meißen: Was siehst du?", steps: ["Bad Schandau liegt in der Sächsischen Schweiz – Sandsteinfelsen wie die Bastei.", "Flussabwärts erreichst du Pirna.", "In Dresden siehst du Frauenkirche und Semperoper.", "Meißen ist bekannt für die Albrechtsburg und das Porzellan."], answer: "Elbsandsteingebirge → Pirna → Dresden → Meißen" }
    ],
    match: [["Dresden", "Landeshauptstadt"], ["Leipzig", "größte Stadt"], ["Fichtelberg", "höchster Berg"], ["Sorben", "Volk in der Lausitz"], ["Bastei", "Sächsische Schweiz"], ["Meißen", "Porzellan"]],
    order: { prompt: "Ordne die Orte an der Elbe flussabwärts.", items: ["Bad Schandau", "Pirna", "Dresden", "Meißen", "Riesa", "Torgau"] }
  },
  "geo6-europa": {
    theory: [
      { h: "Ein kleiner Kontinent", p: "Europa ist nach Australien der zweitkleinste Kontinent, aber dicht besiedelt und hat über 40 Staaten. Die Küste ist stark gegliedert: Viele Halbinseln, Inseln und Buchten sorgen dafür, dass kaum ein Ort sehr weit vom Meer entfernt liegt." },
      { h: "Großlandschaften", p: "Im Norden haben Gletscher Skandinavien geformt. Durch die Mitte zieht sich ein Tiefland von Frankreich bis nach Russland. Im Süden liegen Hochgebirge wie Pyrenäen, Alpen, Apennin und Karpaten." },
      { h: "Nordeuropa", p: "Skandinavien liegt teilweise nördlich des Polarkreises. Dort geht die Sonne im Sommer wochenlang nicht unter, das ist die Mitternachtssonne. Im Winter herrscht Polarnacht. Norwegen ist für seine Fjorde bekannt, Finnland für seine vielen Seen." },
      { h: "Südeuropa", p: "Am Mittelmeer herrscht Mittelmeerklima mit heißen, trockenen Sommern und milden, feuchten Wintern. Typisch sind Oliven, Zitrusfrüchte und Wein. In Italien und Griechenland gibt es aktive Vulkane und Erdbeben." },
      { h: "Die Europäische Union", p: "Viele Staaten Europas arbeiten in der Europäischen Union zusammen. Sie haben einen gemeinsamen Markt, viele bezahlen mit dem Euro, und man kann ohne Grenzkontrollen zwischen vielen Ländern reisen. Wichtige Einrichtungen der EU haben ihren Sitz in Brüssel." }
    ],
    examples: [
      { task: "Warum sind die Winter in Irland milder als in Polen, obwohl beide ähnlich weit nördlich liegen?", steps: ["Irland liegt am Atlantik.", "Der Golfstrom bringt warmes Wasser, das Meer speichert Wärme.", "Polen liegt weiter im Inneren des Kontinents, wo der Einfluss des Meeres fehlt."], answer: "Irland hat Seeklima, Polen ein kontinentaleres Klima." }
    ],
    match: [["Skandinavische Halbinsel", "Norwegen"], ["Iberische Halbinsel", "Portugal"], ["Apenninenhalbinsel", "Italien"], ["Wolga", "längster Fluss"], ["Ural", "Grenze zu Asien"], ["Ätna", "Vulkan auf Sizilien"]],
    order: { prompt: "Ordne die Länder von West nach Ost.", items: ["Portugal", "Spanien", "Frankreich", "Deutschland", "Polen"] }
  },
  "geo6-klima": {
    theory: [
      { h: "Wetterelemente", p: "Das Wetter wird durch Wetterelemente beschrieben: Temperatur, Niederschlag, Luftdruck, Wind, Bewölkung und Luftfeuchtigkeit. Wetterstationen messen sie regelmäßig, Satelliten beobachten die Wolken aus dem All." },
      { h: "Wie entsteht Wind?", p: "Wind entsteht durch Unterschiede im Luftdruck. Die Luft strömt vom Hochdruckgebiet zum Tiefdruckgebiet. Je größer der Unterschied, desto stärker weht der Wind. In Deutschland kommt der Wind meist aus westlichen Richtungen." },
      { h: "Der Wasserkreislauf", p: "Die Sonne lässt Wasser aus Meeren, Seen und Pflanzen verdunsten. Der Wasserdampf steigt auf, kühlt ab und bildet Wolken. Es regnet oder schneit, und das Wasser fließt über Flüsse oder das Grundwasser zurück ins Meer." },
      { h: "Klimazonen", p: "Am Äquator treffen die Sonnenstrahlen steil auf, an den Polen flach. Darum ist es am Äquator warm und an den Polen kalt. So entstehen die Klimazonen: tropische Zone, Subtropen, gemäßigte Zone und kalte Zone. Deutschland liegt in der gemäßigten Zone." },
      { h: "Klimadiagramme lesen", p: "Lies zuerst Ort und Höhe ab. Bestimme dann den wärmsten und den kältesten Monat und die Jahresmitteltemperatur. Zum Schluss betrachtest du den Niederschlag: Wann fällt viel, wann wenig? So kannst du verschiedene Orte vergleichen." }
    ],
    examples: [
      { task: "Auf dem Fichtelberg (1.215 m) ist es kälter als in Leipzig (etwa 115 m). Um wie viel ungefähr?", steps: ["Höhenunterschied: etwa 1.100 m", "Pro 100 m wird es im Schnitt etwa 0,5 bis 0,6 °C kühler.", "11 · 0,5 °C ≈ 5,5 °C und 11 · 0,6 °C ≈ 6,6 °C"], answer: "etwa 5 bis 7 °C kälter" }
    ],
    match: [["Thermometer", "Temperatur"], ["Regenmesser", "Niederschlag"], ["Barometer", "Luftdruck"], ["Windfahne", "Windrichtung"], ["Hochdruckgebiet", "meist sonniges Wetter"], ["Tiefdruckgebiet", "oft Wolken und Regen"]],
    order: { prompt: "Ordne den Wasserkreislauf.", items: ["Verdunstung", "Wolkenbildung", "Niederschlag", "Abfluss ins Meer"] }
  }
};
for (const t of TOPICS) Object.assign(t, EXTRA[t.id] || {});
