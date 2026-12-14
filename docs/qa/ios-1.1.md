# iOS 1.1 vorbereiten und prüfen

[Auftrag #772](https://github.com/ostheimer/cloudlearn/issues/772#issuecomment-7703376488) · [Deutsche Felder und Neuerungen](../runbooks/app-store-connect-fill-in.md) · [Bilder](../screens/app-store/README.md)

## Sprache

1. Im Release-Profil `EAS_BUILD_PLATFORM=ios` setzen. Die App startet mit der ersten unterstützten Sprache in der iOS-Präferenzliste. Die App-Wahl hat Vorrang vor dem Regionsformat. Ohne Präferenz gilt Deutsch, bei fehlender Liste dient das Gebietsschema als Rückfallwert. Android und Web starten weiter auf Deutsch.
2. In einem leeren Testverzeichnis mit dem aktuellen Quellstand nach `pnpm install --frozen-lockfile` unter `apps/mobile` den iOS-Prebuild mit `pnpm exec expo prebuild -p ios --no-install` ausführen. Für lokale Strukturtests wie in `scripts/release-platform.test.ts` nur Testwerte verwenden. Expo erzeugt aus `locales` die Kamera-, Foto- und Face-ID-Texte für beide Sprachen. Im erzeugten App-Paket die beiden `InfoPlist.strings` in `de.lproj` und `en.lproj` sowie `CFBundleLocalizations` und `CFBundleShortVersionString` per `plutil` prüfen.
3. Am separaten Simulator mit lokalen Daten die App jeweils neu starten. `xcrun simctl launch --terminate-running-process "$UDID" app.clearn -AppleLanguages '(en)' -AppleLocale de_AT` muss „Library“ anzeigen, die Gegenprobe mit `'(de)'` und `en_US` „Bibliothek“. In 1.0 erschien beide Male „Bibliothek“. Lerninhalte, Sprache der importierten Unterlagen und die Vorlesesprache der Karten bleiben unabhängig. Die Prüfungen decken die Hauptwege ab. Einzelne Nebenfunktionen und Servermeldungen können weiter auf Deutsch erscheinen.
4. Auf dem späteren TestFlight-Gerät die Sprache direkt in den iOS-Einstellungen wechseln und den Neustart prüfen. Nach Veröffentlichung die angezeigten Sprachen im Store kontrollieren. [Apple zur Erkennung](https://developer.apple.com/forums/thread/765946) und [Expo zur Sprachwahl](https://docs.expo.dev/guides/localization/).

## Lokaler Build mit Xcode 27.2

In einer frischen Build-Kopie unter `apps/mobile/ios` nach dem Prebuild `pod install --no-repo-update` ausführen. Der hier verwendete Stand enthält RNPurchases 9.8.0 und RevenueCat 5.57.1. Bei Xcode 27.2 scheitert der unveränderte Build zunächst an alten Deployment-Targets einzelner Pods, dann am doppelt erzeugten Swift-Initialisierer in PaywallColor. Die folgenden Schritte betreffen nur die lokale Build-Kopie.

- Nach der Pod-Installation aus `apps/mobile` einmal `node scripts/prepare-xcode27.mjs` ausführen. Das Skript verschiebt den vorhandenen öffentlichen Initialisierer aus der Extension in den Typ innerhalb derselben SwiftUI-Bedingung. Es prüft die SHA-256-Werte vor und nach der Änderung, erkennt wiederholte Ausführung und bricht bei fremden Versionen ab. Kein automatischer Installationsschritt. Bei aktualisiertem SDK zuerst ohne diesen Schritt bauen.
- Bei `xcodebuild` die App-Mindestversion `IPHONEOS_DEPLOYMENT_TARGET=15.1` auch auf die Pods anwenden. Für den lokalen Simulator `-workspace ios/clearn.xcworkspace -scheme clearn -configuration Release -destination "platform=iOS Simulator,id=$UDID" CODE_SIGNING_ALLOWED=NO` verwenden. Der Lauf für die Bilder nutzt ein lokal eingebettetes JavaScript-Bundle, lokale Antworten, keine produktiven Konten und keine echten KI-Aufrufe.
- Vor der Signierung die bisherige Buildnummer und das zugehörige Distributionsprofil kontrollieren. Der lokale Zähler in app.json ist bei EAS mit Remote-Versionierung kein Beleg für die nächste freie Nummer. Ein lokales Archiv erhöht den EAS-Zähler nicht. Für weitere Builds die bereits verwendeten Nummern in App Store Connect abgleichen.

## Ablauf mit Testdaten

Auf einem frisch installierten iPhone 17 Pro Max mit iOS 26.5 zuerst den leeren Scan ohne Entwurf bestätigen, dann das Beispielblatt aus der Fotomediathek wählen. Kosten und Übermittlung bestätigen. Lokal zwei Fragen zu Merkur und Venus liefern. Vorschau ins neue Deck „Planeten“ speichern, beide Karten lernen und die Runde beenden. Im Scan darf kein altes Ergebnis stehen. Dasselbe Foto nochmals wählen und im bestehenden Deck speichern. Es müssen zwei Karten bleiben. Deck in der Bibliothek lange drücken, Löschen bestätigen und zum leeren Scan zurückkehren. Es darf weder ein gespeichertes Ergebnis noch ein unfertiger Import erscheinen. Die Dublettenprüfung der KI-Ausgabe (16 Vorschläge auf acht Karten) separat im API-Test prüfen. Die lokale Testantwort protokolliert nur Aufrufart und Anzahl. Die dauerhaften Regressionstests laufen mit `pnpm --filter @clearn/mobile exec vitest run src/i18n/startup.test.ts src/features/capture/scanScreenLifecycle.test.tsx src/components/studyResults.test.tsx scripts/release-platform.test.ts scripts/store.test.mjs`.

Die Store-Serie verwendet für die sechs Ansichten denselben Lernstoff mit acht vorbereiteten Karten. In Bild 4 ist Jupiter als richtige Antwort markiert. Bild 5 zeigt 100 Bewertungen mit 80 richtigen Antworten. Bild 6 zeigt fünf aktive und drei archivierte Decks.

## Noch ausstehend

Kein Geräte- oder Kaufnachweis durch den Simulator. Vor Einreichung TestFlight-Smoke auf einem echten iPhone, Anmeldung, Wiederherstellung, Käufe und Datenschutzangaben prüfen. Das öffentliche Angebot bleibt bis zu einer gesonderten Freigabe auf 1.0. Der Stand von Archiv und Entwurf wird in #772 dokumentiert.
