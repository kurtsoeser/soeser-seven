# SÖSER SEVEN · GitHub Pages App

**BUILD. BATTLE. CHAOS. REPEAT.**

Eine mobile Sammlung von LEGO-Spielen mit 200 Challenges in den Kapiteln A bis G.

67 Challenges können eine lokale Modellvorlage zeigen oder verdeckt aufgeben. Die 22 digitalen Modellvorlagen liegen unter `assets/models/`; Favoriten, Bewertungen und die bestehende Spiellogik bleiben lokal im Browser erhalten.

## Status

Der V27-Starter ist integriert. Die bestehende Oberfläche, alle 200 Challenge-Karten und die ausgelagerte Spiellogik werden lokal und auf GitHub Pages geprüft. Die spätere V28-Vereinfachung ist gezielt auf diesen stabilen Stand übertragen.

Alle Challenge-Daten stehen zunächst weiter in `index.html`. `data/challenges.json` ist ein exportierter Referenzbestand und noch keine unabhängige Datenquelle.

## Lokal starten

Im Projektordner einen lokalen HTTP-Server starten:

```powershell
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## GitHub Pages

Der Repositoryinhalt kann direkt über GitHub Pages aus dem Repository-Root bereitgestellt werden:

1. In GitHub **Settings → Pages** öffnen.
2. **Deploy from a branch** auswählen.
3. `main` und `/ (root)` verwenden.
4. Die veröffentlichte URL anschließend auf Smartphone-Breiten testen.
