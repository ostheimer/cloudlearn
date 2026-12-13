# DESIGN.md – clearn

Stand 13.12.2026. Alle Gruppen aus [Mobile](apps/mobile/src/theme.ts) und [Startbild](apps/mobile/app.json),
[Statistik](apps/mobile/app/(tabs)/stats.tsx) und [Web](apps/web/app/globals.css)
mit Git und Textsuche ausgelesen. Änderungen per Pull Request.

## Steckbrief

Helle Lernflächen, dunkle Schrift und kräftiges Indigo für Aktionen. Direkte
Du-Ansprache auf Deutsch, eigene englische Fassung. Referenz [clearn](https://clearn-web.vercel.app/).

## Farbrollen

| Rolle | Mobil, soweit gleich auch Web |
| --- | --- |
| Hintergrund und Karten | #f8fafc und #ffffff, Web-Grundfläche weiß |
| Text und Nebentext | #0f172a und #64748b |
| Hauptaktion und dunklere Variante | #6366f1 und #4f46e5 (Web-App beim Darüberfahren), Schrift weiß |
| Akzent und helle Aktionsfläche | #8b5cf6 und #eef2ff |
| Rand und zweite Fläche | #e2e8f0 und #f1f5f9 |
| Fehler, Warnung, Erfolg | #ef4444, #f59e0b, #10b981 (mobil) |
| Dunkelmodus | Hintergrund und Karten mobil #0f172a und #1e293b, Web #0b1120 und #131c30 |

## Schriften

Systemschrift, auf Apple-Geräten San Francisco. Web-Fallbacks siehe `--font-sans`.

| Rolle | Größe und Stärke |
| --- | --- |
| Titel | Statistik mobil 24/700, Web 2–3 rem/800 mit Zeilenhöhe 1,08 und Laufweite −0,025 em |
| Abschnitt und Karten | Web 1,6–2,4 rem/800 und 1,2 rem/700, Zeilenhöhen 1,15 und 1,3 |
| Fließtext und Hinweise | Mobil 15 und 11–13, Stärken 400–800 |

## Abstände und Raster

Mobil 4, 8, 12, 16, 20, 24, 32 Punkte. Web maximal 1120 px, Seitenrand
20–40 px und Abschnittsabstand 56–112 px (`.section`).

## Radien und Flächen

Mobil 8, 12, 16, 20 oder ganz rund. Schatten mit 4–10 % Schwarz.
Web 8, 12, 16, 24, 32 px oder ganz rund, Schattentöne aus #0f172a.

## Bewegung

Web-Knöpfe bewegen sich in 150 ms und wechseln Farben in 200 ms (ease).
Das Stylesheet berücksichtigt reduzierte Bewegung.

## Bausteine

Web-App mit flächiger Hauptaktion, 12 px Radius, 13 × 22 px Innenabstand
und Schriftstärke 700. Mobil helle Karten und Lucide-Symbole.
Die deutschen Store-Motive zeigen echte App-Ansichten auf einer einfarbigen
Fläche in #4f46e5 mit weißer Systemschrift ([Auftrag](https://github.com/ostheimer/cloudlearn/issues/772#issuecomment-7670470537)).
