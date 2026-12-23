# Google-Autocomplete Keyword-Recherche (Alphabet-Methode)

**Datum:** 2026-12-12  
**Quelle:** `https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de`  
**Rohdaten:** [autocomplete-2026-12-12.json](./autocomplete-2026-12-12.json)  
**Seeds:** praxiseinrichtung, praxiseinrichtung köln, büroeinrichtung, teeküche, teeküche büro, stahlküche, edelstahlküche gewerbe, einbauküche erftstadt, küchenmontage, objektmöbel, coworking einrichtung  
**Ergebnis:** 859 unique Suggestions (bare seed + seed + a–z)

## Methode

Pro Seed: eine Abfrage ohne Zusatzbuchstaben sowie 26 Abfragen mit ` a` … ` z`. Rate-Limit ca. 180 ms zwischen Requests. Script: `scripts/fetch-autocomplete.mjs`.

## Relevanz-Filter

Ausgeschlossen (für uns nicht umsetzbar oder fachfremd): Abschreibung/AfA/Buchhaltung, gebraucht/Kleinanzeigen/IKEA-Preise, reine Markennamen/Wettbewerber, Outdoor-/Radweg-„Stahlküche“, Übersetzungen/Definitionen, Städte außerhalb NRW ohne lokalen Bezug.

---

## Nach Leistungsbereich

### Praxiseinrichtung

| Term / Intent | Status vor Update | Maßnahme |
|---|---|---|
| praxiseinrichtung, praxiseinrichtung arztpraxis, empfang / empfangstheke, wartezimmer | bereits abgedeckt (Service + Regional) | — |
| praxiseinrichtung köln | Regionalseite `/praxiseinrichtung-koeln-bonn` | — |
| praxiseinrichtung physiotherapie / ergotherapie / psychotherapie / zahnarzt / hausarzt | nur teilweise (allgemein „Arzt-/Therapie“) | FAQ ergänzt: Fachrichtungen |
| Maßanfertigung vs. Systemmöbel (Suchintent hinter „praxiseinrichtung möbel“) | fehlte | Vergleichsseite `/ratgeber/praxiseinrichtung-massanfertigung-oder-systemmoebel` |
| günstige praxiseinrichtung / gebraucht | bewusst nicht | keine Preise in €, kein Gebrauchtmarkt |

### Büroeinrichtung & Coworking

| Term / Intent | Status | Maßnahme |
|---|---|---|
| büroeinrichtung modern / komplett / empfangstheke | Serviceseite | — |
| büroeinrichtung checkliste | fehlte | FAQ: grobe Planungs-Checkliste |
| einrichtung coworking space | Objekt-/Büro-Seiten | FAQ + Querverweis Ratgeber/Teeküche |
| büroeinrichtung planen kostenlos | Erstgespräch/Aufmaß kostenlos bereits FAQ | — |

### Teeküche / Büroküche

| Term / Intent | Status | Maßnahme |
|---|---|---|
| teeküche büro, klein / mini, mit kühlschrank, mit spüle / geschirrspüler, ohne herd | teilweise | FAQ + Vergleichsseite Pantry vs. Einbau |
| teeküche büro regeln / arbeitsstättenverordnung / dguv / brandschutz / vorschriften | fehlte | FAQ nur allgemein (keine Rechtsberatung) |
| teeküche praxis | fehlte | FAQ Schwestern-/Personalküche |
| teeküche kosten / ikea | bewusst nicht detailliert | keine €-Preise; qualitativ in Vergleichstabelle |

### Stahlküche / Edelstahlküche Gewerbe

| Term / Intent | Status | Maßnahme |
|---|---|---|
| stahlküche / stahlküchen | Leistung (keine eigene URL; siehe Küchenstudio) | — |
| edelstahlküche gewerbe | Suggest leer; Intent klar | Vergleich Stahl vs. Holz im Gewerbe |
| stahlküche reinigen | fehlte | kurzer FAQ-/Abschnitt Hygiene/Reinigung |
| outdoor / radtour / schweiz / forster | irrelevant | weggelassen |

### Einbauküche Erftstadt / Küchenmontage

| Term / Intent | Status | Maßnahme |
|---|---|---|
| einbauküche erftstadt | Suggest leer; Seite `/kuechenstudio-erftstadt` existiert | — |
| küchenmontage ablauf / dauer / in der nähe / köln | teilweise (FAQ Montage) | FAQ Ablauf geschärft |
| küchenmontage kosten / preis / € | bewusst nicht | nur qualitative Hinweise, Verweis Festpreisangebot |

### Objektmöbel

| Term / Intent | Status | Maßnahme |
|---|---|---|
| objektmöbel (generisch) | Serviceseite | — |
| viele Hersteller-Namen in Suggest | Wettbewerb | nicht übernommen |

---

## Vergleichsseiten (aus Daten abgeleitet)

1. **Heißwasserhahn oder Wasserkocher in der Büro-Teeküche?** — Ausstattungs-Intent Teeküche/Quooker  
2. **Arbeitsplatten: HPL, Mineralwerkstoff, Quarzkomposit, Edelstahl** — Praxis-/Teeküchen-Intent (Arbeitsplatte, Hygiene)  
3. **Praxiseinrichtung: Maßanfertigung oder Systemmöbel?** — Möbel-/Fachrichtungs-Intent  
4. **Teeküche: Pantry-Modul oder individuelle Einbau-Teeküche?** — mini/klein/ohne Herd/Ausstattung  

*(Hinweis: Ein früher geplanter Stahl-vs.-Holz-Vergleich wurde auf Wunsch des Owners entfernt und durch den Heißwasserhahn-Vergleich ersetzt.)*

Hub: `/ratgeber`

## Bewusst ausgelassen (Faktizität / Scope)

- Euro-Preise, Stunden- oder Meterpreise für Montage  
- AfA/Abschreibung Praxiseinrichtung  
- Finanzierung, Altküchen-Entsorgung, Geräte-Übernahme  
- Konkrete Rechtsaussagen zu Brandschutz/ArbStättV (nur allgemeiner Hinweis)  
- Wettbewerbs- und Gebrauchtmarkt-Keywords  
- Outdoor-/Freizeit-„Stahlküche“
