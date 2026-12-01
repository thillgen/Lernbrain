# Wissensranzen

Interaktive Lern-App für das Gymnasium, Klassen 5 und 6 – angelehnt an den sächsischen Lehrplan.
Fächer: Deutsch, Mathematik, Biologie, Geschichte, Geografie.

- Theorie mit Vorlesefunktion (Pause, Weiter, Stopp, Tempo)
- Merkwissen, Schritt-für-Schritt-Beispiele, Mitmach-Übungen und Mathe-Labore
- Quiz mit Sternen, XP und Tagesmix
- Arbeitsblatt-Generator mit Lösungen (Download als druckfertige HTML-Datei)
- Persönliches Register mit Karteikarten-Wiederholung

Die App ist eine einzige Datei (`index.html`) und braucht keinen Server.
Fortschritt und Register werden im Browser (localStorage) gespeichert.

## Entwickeln

Quelldateien liegen in `src/`. Nach Änderungen neu bauen:

```bash
sh src/build.sh
```
