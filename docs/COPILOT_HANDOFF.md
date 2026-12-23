# GitHub Copilot / Cursor Handoff: SÖSER SEVEN

## Ziel
Aus dem gelieferten **V27-HTML-Starter** eine stabile, mobile-first, statische Mini-App machen und über GitHub Pages veröffentlichen. Der spätere **V28 UX Refinement**-Stand ist nicht im ZIP enthalten; dessen Verbesserungen erst gezielt nach Stabilisierung übertragen.

## Ausgangslage
- 200 Challenges in sieben Kapiteln A–G, feste IDs (A-001 etc.).
- 67 Challenges können lokale Modellvorlagen sichtbar oder verdeckt nutzen; die 22 digitalen Vorlagen liegen unter `assets/models/`.
- Dunkles Schwarz-Gold-Design, Blueprint-Bilder, Start Here, Christmas Run, LEGO-Inventar.
- Spielmodus mit Regeln, Timer, W6-Würfel, Teamgenerator, Favoriten, Sternebewertungen und zusätzlichen Namen.
- Vorhandenes JavaScript und CSS wurden nur aus HTML ausgelagert.
- `data/challenges.json` wurde aus den Karten exportiert und enthält synchron 200 Einträge; der Renderer verwendet weiterhin die HTML-Karten.

## Verbindliche Arbeitsweise
- Zuerst **lokal starten und bestehendes Verhalten prüfen**. Fehler dokumentieren, nicht blind umstrukturieren.
- **Ein lokales Verzeichnis, Branch `work`, ein schreibender Agent.** `main` bleibt der stabile Veröffentlichungsstand.
- Eine logisch abgeschlossene Änderung → relevanter Test → Commit → nächste Änderung.
- Keine React-, Vite-, Backend-, Datenbank-, Auth- oder API-Migration ohne konkreten Bedarf.
- Keine Änderungen an Spielregeln, Challenge-IDs oder Datenmodellen nur zur technischen Vereinfachung.

## Phase 1: Funktionalität sichern
1. Browserkonsole prüfen; CSS, JS und alle Bilder laden ohne 404.
2. 200 Karten und Kapitel A–G zählen, Suche, Filter, Favoriten, Bewertungen testen.
3. Jede Challenge lässt sich öffnen und schließen; Timer startet/pausiert/resetet, W6 zeigt 1–6.
4. Personen auswählen, hinzufügen, löschen; 2er-/3er-Teams auslosen, Jokerfälle prüfen.
5. Mobile Breiten 320, 375, 390, 768 px: kein horizontaler Overflow, große Touch-Ziele.
6. Browser-Speicher bleibt auf demselben Origin erhalten; kein behaupteter geräteübergreifender Sync.

## Phase 2: V28 gezielt nachziehen
- Kompakte Challenge-Vorschau: Titel, Dauer, Spielerzahl, Mechanik, kurzer Teaser und prominentes „Spiel öffnen“.
- Vollständige Regeln nur in der Spielansicht, aber Printansicht weiter vollständig.
- Personenbereich standardmäßig eingeklappt mit Anzeige der ausgewählten Anzahl.
- Spielerzahlfilter hinzufügen und mit bestehenden Filtern kombinieren; Solo, exakte Werte, Bereiche und „4 oder 6“ korrekt interpretieren.
- Blueprint-Motive auf kleinen Displays gut sichtbar, ohne Lesbarkeit zu beeinträchtigen.

## Phase 3: Datenstruktur nur wenn stabil
- Eine **einzige** führende Datenquelle definieren: `data/challenges.json` und daraus Karten rendern **oder** den HTML-Katalog bewusst beibehalten. Nicht parallel divergierende Inhalte pflegen.
- Bei JSON-Migration sämtliche 200 IDs, Regeln, Siegbedingungen und Chaosvarianten 1:1 vergleichen.
- Such- und Sortierlogik, Bewertungen und Favoriten mit bestehenden LocalStorage-Keys kompatibel halten; Migration nur falls nötig.

## Phase 4: GitHub Pages
- Repository `soeser-seven`, `work` entwickeln, `main` bewusst freigeben.
- Einfachste GitHub-Pages-Variante: `main` / root, ohne Build-Workflow.
- Vor Veröffentlichung prüfen, ob die festen Familienvornamen im öffentlichen Repository bleiben dürfen.
- URL am Smartphone testen. Keine Veröffentlichung als erledigt melden, bevor die Pages-URL tatsächlich funktioniert.

## Abnahmekriterien
- 200 eindeutige Challenges; alle sieben Kapitel.
- Keine Konsolenfehler oder fehlenden Bilder; keine horizontalen Scrollbalken bei 320 px.
- Challenge Finder, Teamgenerator, Timer, Würfel, Bewertungen und Favoriten funktionieren.
- Keine verlorenen Inhalte oder veränderten Challenge-IDs.
- GitHub Pages lädt aus `main`; Dokumentation nennt öffentliche URL und Teststatus.

## Nicht-Ziele
Kein Login, kein gemeinsames Bewertungsbackend, keine PWA, keine große Architektur- oder Design-Neuentwicklung, kein unnötiger Build-Prozess.
