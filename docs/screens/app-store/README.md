# clearn im deutschen App Store

Stand 14.12.2026 · [Auftrag #772](https://github.com/ostheimer/cloudlearn/issues/772#issuecomment-7703376488) · [Texte zum Kopieren](../../runbooks/app-store-connect-fill-in.md)

Nur die sechs PNGs aus [ios/de-DE](ios/de-DE/) für das große iPhone verwenden.
Die [Übersicht](uebersicht.png) dient zur Sichtprüfung. Das Paket ist für
iOS 1.1 vorbereitet. Vor einer Einreichung gegen den ausgewählten
Build prüfen. Der laufende Store-Test bleibt unverändert.

| Datei | Überschrift | Ansicht |
| --- | --- | --- |
| [01-foto](ios/de-DE/01-foto.png) | Vom Foto zur Karteikarte | Lernblatt, bearbeitbarer Deck-Titel und Karten zum Sonnensystem |
| [02-vorschau](ios/de-DE/02-vorschau.png) | Die KI übernimmt die Arbeit | Ende der bearbeitbaren Vorschau vor dem Speichern |
| [03-lernarten](ios/de-DE/03-lernarten.png) | Lerne auf deine Art | Lernarten im Deck |
| [04-quiz](ios/de-DE/04-quiz.png) | Teste dein Wissen | Multiple Choice mit Auswertung |
| [05-fortschritt](ios/de-DE/05-fortschritt.png) | Behalte deinen Fortschritt im Blick | Genauigkeit und Wiederholungen in sieben Tagen |
| [06-bibliothek](ios/de-DE/06-bibliothek.png) | Dein Lernstoff an einem Ort | Fünf aktive und drei archivierte Decks |

## Herkunft

Native Aufnahmen mit `simctl io` im lokalen iPhone 17 Pro Max mit iOS 26.5.
App-Version 1.1 mit deutschem Sprachwunsch, Release-Konfiguration und lokalen
[Testdaten](../../qa/ios-1.1.md). Die Aufnahmen ersetzen die Serie aus 1.0 Build 8,
unter anderem wegen des neuen Felds für den Deck-Titel.
Es handelt sich um eine lokale Simulator-Kompilierung. Der Testaufbau
startet die echten React-Native-Ansichten direkt mit lokalen Zuständen.
Lernblatt, Antworten, Kontostand und Lernverlauf sind Beispieldaten.
Die Vorschau zeigt ein vorbereitetes Ergebnis ohne Live-KI-Aufruf.
Die Grenzen entsprechen dem Gratis-Tarif in
[featureGates.ts](../../../apps/api/src/lib/featureGates.ts).

Für jede Aufnahme einen zusammenhängenden Ausschnitt proportional in
den Rahmen setzen. Weiße Systemschrift auf der Startbildfarbe #4f46e5.
Kein Nachzeichnen oder Austauschen von Bedienelementen. Auf echte Umlaute,
vollständige Texte und freie Sicht ohne Systemdialoge achten.

## Prüfen

- [Apple-Format](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) je Bild `1320 x 2868`, RGB-PNG ohne Alpha.
- `pnpm --filter @clearn/mobile store:check` prüft die Felder und die Reihenfolge der Überschriften.
- `pnpm --filter @clearn/mobile exec vitest run scripts/store.test.mjs` prüft zusätzlich die sechs Bilddateien.
- Jedes Motiv in Handygröße ansehen. Bei einem neuen Build Funktionen, Preise und Limits erneut abgleichen.

Das alte Kommando `screenshots:store` erzeugt historische Fünfer-Entwürfe.
Es schreibt standardmäßig nach `.tmp/app-store-draft/de-DE`. Die Gastbilder unter
`raw/` und die alten Entwürfe gehören nicht zum Upload.
