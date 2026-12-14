# App Store Connect Fill-In Pack

Deutsches Store-Paket vom 14.12.2026 für iOS 1.1. Der Dashboard-Stand unten ist historisch.

## Ziel

Diese Datei ist das Copy/Paste-Paket für die App-Store-Connect-Seite von `clearn`.
Sie bündelt die Felder, die auf der Versionsseite und den angrenzenden
App-Store-Bereichen einzutragen sind.

Nicht auf `Zur Prüfung hinzufügen` klicken, bevor die offenen Punkte im
Abschnitt [Vor Review-Submission](#vor-review-submission) erledigt sind.

## Kanonische App-Daten

- App-Name: `clearn – KI-Karteikarten` (Deutsch)
- Bundle ID: `app.clearn`
- SKU: `app.clearn`
- App Store Connect App ID: `6766691399`
- Primäre Sprache: Deutsch
- Kategorie: Bildung
- Anbieter/Verkäufername: Andreas Ostheimer
- Copyright: `2026 Andreas Ostheimer`
- Support-URL: `https://clearn-web.vercel.app/support`
- Marketing-URL: `https://clearn-web.vercel.app`
- Datenschutz-URL: `https://clearn-web.vercel.app/privacy`
- Impressum/Kontakt: `https://clearn-web.vercel.app/impressum`

Der Anbieter-/Verkäufername wird bei der aktuellen persönlichen
Apple-Developer-Mitgliedschaft durch den gesetzlichen Namen des Mitglieds
bestimmt und ist daher für diesen Release `Andreas Ostheimer`.

Andreas Ostheimer hat für diesen Release den Copyright-Eintrag
`2026 Andreas Ostheimer` festgelegt. Apple verlangt hier die Person oder
Rechtsperson, die die ausschließlichen Rechte an der App hält; dies folgt nicht
automatisch aus dem Apple-Verkäufernamen.

Quellen: [Apple zum Entwicklernamen](https://developer.apple.com/help/app-store-connect/create-an-app-record/set-your-developer-name),
[Apple zum Copyright-Feld](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information).

## Dashboard-Stand vom 22. September 2026

- Das Copyright-Feld der iOS-Version 1.0 ist in App Store Connect als
  `2026 Andreas Ostheimer` gespeichert.
- Der Vertrag für gebührenpflichtige Apps, das Bankkonto und W-8BEN werden in
  App Store Connect als aktiv angezeigt. DAC7 zeigt noch fehlende Informationen.
- Die Abo-Gruppe `clearn Pro` enthält `ai.clearn.pro.monthly` und
  `ai.clearn.pro.annual`. Beide Abos sind in allen 175 Regionen verfügbar,
  haben deutsche und US-englische Anzeigetexte und sind noch nicht zur Prüfung
  eingereicht. Der österreichische Basispreis beträgt 4,99 € pro Monat bzw.
  39,99 € pro Jahr. Das Monatsabo hat ein Einführungsangebot: die erste Woche
  kostenlos, ab 22. September 2026 ohne Enddatum in 175 Regionen.
  Beide Abos stehen in derselben Apple-Abo-Stufe 1, weil sie denselben
  Pro-Zugang mit unterschiedlicher Laufzeit gewähren.
- Der nicht verbrauchbare Kauf `ai.clearn.lifetime` ist in 175 Regionen
  verfügbar, hat deutsche und US-englische Anzeigetexte und einen
  österreichischen Basispreis von 89,99 €. Er ist noch nicht zur Prüfung
  eingereicht.
- Die Apple-In-App-Kauf-Integration zeigt derzeit **0 aktive Schlüssel**.
  Deshalb ist die echte Apple-App in RevenueCat noch nicht verbunden; dort
  existieren bislang nur die Entitlements `pro` und `lifetime` ohne Produkte.
  Erst nach der Apple-Verbindung können Store-Produkte und das Offering
  verknüpft und auf einem Gerät geprüft werden.

## Nächste iPhone-Version — Deutsch

### Werbetext

```text
Fotografiere deine Schulunterlagen und lass die KI daraus Karteikarten erstellen. Spare Zeit bei der Vorbereitung und lerne gezielt für deine nächste Prüfung.
```

### Beschreibung

```text
Morgen Prüfung und noch einen ganzen Stapel Unterlagen vor dir?

Fotografiere eine Seite aus deinem Heft. Aus „Merkur ist der Sonne am nächsten“ macht clearn zum Beispiel die Frage „Welcher Planet ist der Sonne am nächsten?“ und die passende Antwort. Du prüfst die Vorschläge der KI, änderst bei Bedarf einzelne Karten und speicherst sie in deiner Bibliothek.

Du kannst auch Text einfügen, eine Webseite per Link einlesen oder PDFs mit Text importieren. Für die KI brauchst du Lernpunkte. Beim Lernen verdienst du neue Punkte.

Wie gut sitzt der Stoff schon?
• Dreh Karteikarten um, löse ein Quiz oder fülle Lücken aus.
• Ordne Begriffe zu und probiere vor der Prüfung einen Test.
• In der Statistik siehst du, wie oft du richtig liegst.

Wenn du eine Karte bewertest, plant clearn die nächste Wiederholung. So übst du schwierige Karten häufiger und wiederholst fällige Karten zur richtigen Zeit.

Mit clearn Pro kannst du mehr Karten speichern, Decks zum Offline-Lernen herunterladen und Teile von Bildern zum Üben verdecken. Du erhältst jeden Monat Lernpunkte und brauchst für jeden Scan weniger davon. Pro gibt es als Monats- oder Jahresabo. Das Abo verlängert sich automatisch, bis du es in deinem Apple-Konto kündigst. Mit clearn Lifetime schaltest du Pro einmalig ohne Abo frei.

Du kannst clearn ohne Konto ausprobieren. Für Scans, Synchronisierung, Lernfortschritt und Käufe ist ein Konto erforderlich. Auf unterstützten Geräten kannst du die App zusätzlich mit Face ID schützen.

Nutzungsbedingungen
https://clearn-web.vercel.app/terms

Datenschutz
https://clearn-web.vercel.app/privacy
```

Hinweis: Vor Submission die PDF-/URL-Claims nur beibehalten, wenn der hochgeladene
Build diese Flows stabil abdeckt. Sonst die Beschreibung enger auf Foto/Text
formulieren.

### Keywords

```text
prüfung,schule,studium,matura,abitur,vokabeln,quiz,lernzettel,notizen,flashcards,wiederholen,pdf
```

### Support-URL

```text
https://clearn-web.vercel.app/support
```

### Marketing-URL

```text
https://clearn-web.vercel.app
```

## App-Informationen

### Untertitel

```text
Fotografieren, lernen, merken
```

### Kategorie

- Primär: Bildung
- Sekundär: Produktivität oder keine sekundäre Kategorie

### Inhaltsrechte

Vorschlag: `Nein`, sofern keine fremden, lizenzierten Inhalte in der App selbst
ausgeliefert werden. Nutzerimportierte Inhalte zählen nicht als App-eigene
lizenzierte Inhalte.

### Altersfreigabe

Die Altersfreigabe nicht manuell raten, sondern über den App-Store-Connect-
Fragebogen erzeugen. Erwartung für den aktuellen Scope ist eine niedrige
Freigabe, solange keine frei zugänglichen Community-Inhalte, Chats oder
ungefilterten UGC-Flows enthalten sind.

### Neu in Version 1.1

```text
Vor jedem Scan siehst du, wie viele Lernpunkte er kostet. In der Vorschau kannst du den Deck-Titel ändern und Karten bearbeiten. Nach dem Speichern ist der nächste Scan sofort bereit. Am Ende einer Lernrunde siehst du dein Ergebnis und kannst gezielt die Karten wiederholen, die du noch nicht wusstest. In den iPhone-Einstellungen kannst du für clearn Deutsch oder Englisch wählen.
```

Nur im deutschen Entwurf 1.1 eintragen. Werbetext und App-Informationen nur an der eindeutig getrennten Entwurfsressource bearbeiten. Die veröffentlichte 1.0, deren Produktseitentest und die rechtlichen Angaben bleiben unverändert.

## Screenshots

### Upload-Regel

Die [sechs deutschen iPhone-Bilder](../screens/app-store/README.md) in der Reihenfolge 01 bis 06 verwenden. Sie enthalten die Überschriften bereits. Format je Bild `1320 x 2868`, PNG in RGB ohne Alpha. Die Übersicht dient nur zur Kontrolle.

### Captions

```text
Vom Foto zur Karteikarte
Die KI übernimmt die Arbeit
Lerne auf deine Art
Teste dein Wissen
Behalte deinen Fortschritt im Blick
Dein Lernstoff an einem Ort
```

## App-Datenschutz

Vor dem Privacy Questionnaire ein echtes iOS-Archive bauen und den Privacy Report
gegen [docs/runbooks/app-store-privacy-ads.md](/docs/runbooks/app-store-privacy-ads.md)
prüfen.

Der ausfüllbare Entwurf liegt in
[docs/runbooks/app-store-privacy-questionnaire.md](/docs/runbooks/app-store-privacy-questionnaire.md).

Wichtig für die Antworten:

- Rewarded Ads sind deaktiviert (`REAL_ADS_ENABLED=false`); die App bietet
  keine Werbeaktion zum Verdienen von LP und simuliert keine Werbung.
- Die Tracking-Einstellungen bleiben vorhanden und zeigen den deaktivierten
  Werbeumfang. ATT-Codefix und Production-Prebuild sind lokal geprüft; ein
  korrigierter signierter Store-Build und dessen IPA-Readback stehen noch aus.
- Google Mobile Ads und weitere enthaltene SDKs anhand des tatsächlichen
  Release-Builds prüfen. Nicht allein aus deaktivierten Ads auf `kein Tracking` schließen.

## Review Notes

Direkt übernehmen und vor Submission die Platzhalter ersetzen:

```text
clearn ist eine Lern-App, die aus Fotos, Texten, URLs und PDFs Karteikarten erzeugt und diese mit Wiederholungslogik zum Lernen bereitstellt.

Die App kann zuerst ohne Konto geöffnet werden. Scan, Synchronisierung, Lernfortschritt und Käufe benötigen danach ein Konto.

Demo-Konto:
E-Mail: <REVIEW_EMAIL>
Passwort: <REVIEW_PASSWORD>

Kernflow:
1. App öffnen.
2. Optional ohne Konto starten und Home/Decks/Lernen ansehen.
3. Mit dem Demo-Konto anmelden.
4. Scan öffnen und Text eingeben oder Foto/PDF importieren.
5. Karten erzeugen.
6. Lernen öffnen und eine kurze Review-Session abschließen.
7. Profil öffnen und Datenschutz, Support, Tracking-Einstellungen, Face ID und Konto-Löschung prüfen.

Passwort-Zurücksetzung:
Die Passwort-Zurücksetzung läuft über Supabase-E-Mail-Links. Der Link öffnet die App über clearn:// und zeigt den Screen "Neues Passwort setzen".

In-App-Käufe:
clearn nutzt RevenueCat für Store-Produkte und Entitlements.
- ai.clearn.pro.monthly
- ai.clearn.pro.annual
- ai.clearn.lifetime

Werbung und Tracking:
Rewarded Ads sind in diesem Release deaktiviert (REAL_ADS_ENABLED=false). Es gibt keine Werbeaktion zum Verdienen von LP und keine simulierte Werbung. Die Tracking-Einstellungen zeigen den deaktivierten Umfang. ATT-Codefix und Production-Prebuild sind lokal geprüft; eine frühere Zustimmung aktiviert keine Werbung. Vor der Einreichung muss der korrigierte signierte Store-Build bestätigen, dass keine ATT-Freigabe abgefragt wird.

Konto-Löschung:
Nutzer können ihr Konto im Profil löschen. Die Löschung ist sofortig und endgültig und entfernt Konto, Decks, Karten, Reviews, Scans und Lernfortschritt. Ein aktives Apple- oder Google-Abo wird dabei nicht automatisch beendet; die App weist vor der Löschung darauf hin.
```

## Vor Review-Submission

- [ ] Screenshots für Deutsch hochladen.
- [ ] Beschreibung/Keywords/Support-URL/Marketing-URL eintragen.
- [ ] App-Datenschutz-Fragebogen ausfüllen.
- [ ] Preis und Verfügbarkeit setzen.
- [ ] In-App-Käufe/Abos in App Store Connect anlegen.
- [ ] RevenueCat Offerings mit den Store-Produkten verknüpfen.
- [ ] Production- oder TestFlight-Build hochladen und für die neue Version auswählen.
- [ ] Reviewer-Demo-Konto eintragen.
- [ ] Review Notes mit Build-Nummer und bekannten Einschränkungen finalisieren.
- [ ] TestFlight-Smoke auf echtem iPhone bestehen.

## Quellen

- Apple App Store Connect: Screenshot-Spezifikationen
  `https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/`
- Apple App Store Connect: App Previews und Screenshots hochladen
  `https://developer.apple.com/help/app-store-connect/manage-app-information/upload-app-previews-and-screenshots`
- Apple App Store Connect: Platform Version Information
  `https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/`
