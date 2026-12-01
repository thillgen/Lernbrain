#!/bin/sh
# Baut zwei Fassungen:
#   ../index.html      – vollständiges HTML-Dokument für GitHub Pages
#   artifact.html      – Fassung für das Claude-Artifact (ohne eigenes Grundgerüst)
cd "$(dirname "$0")"
body() { cat head.html body.html; echo "<script>"; cat data.js; echo; cat data2.js; echo; cat app2.js; echo; cat app.js; echo "</script>"; }
body > artifact.html
{
  echo '<!doctype html>'
  echo '<html lang="de">'
  echo '<head>'
  echo '<meta charset="utf-8">'
  echo '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
  echo '<meta name="description" content="Lern-App für das Gymnasium Klasse 5 und 6: Deutsch, Mathe, Biologie, Geschichte und Geografie.">'
  echo '<style>body{margin:0}[hidden]{display:none!important}:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>'
  grep -v 'claude:viewport-fit-sides' head.html
  echo '</head>'
  echo '<body>'
  cat body.html; echo "<script>"; cat data.js; echo; cat data2.js; echo; cat app2.js; echo; cat app.js; echo "</script>"
  echo '</body>'
  echo '</html>'
} > ../index.html
