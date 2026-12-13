# ASO Checklist

## Store Assets

- App-Name lokalisiert (DE/EN).
- Untertitel mit Kernversprechen.
- [Deutsche iPhone-Serie](../screens/app-store/README.md) mit Foto, Vorschau, Lernarten, Quiz, Fortschritt und Bibliothek.
- TestFlight-/Closed-Beta-Build mit derselben Copy wie Store-Eintrag.

## Metadata

- Deutsche Keywords zusammen höchstens 100 UTF-8-Bytes, pro Begriff mindestens drei Zeichen.
- Changelog-Template pro Release.
- Datenschutz- und Support-URL aktuell.
- TestFlight-/Beta-Beschreibung erklärt Kernflow in 2-3 Sätzen.
- Paywall-Text und Store-Beschreibung verwenden dieselben Produktbegriffe.
- Store-Metadata-Entwurf: [docs/aso/store-metadata-draft.md](/docs/aso/store-metadata-draft.md)
- App-Store-Connect-Ausfüllpaket: [docs/runbooks/app-store-connect-fill-in.md](/docs/runbooks/app-store-connect-fill-in.md)
- Store-Metadata-Gate läuft grün:

```bash
pnpm --filter @clearn/mobile store:check
```

## Privacy / Ads

- ATT-Flow ist in Review Notes beschrieben: erst kontextueller Pre-Prompt, dann native ATT-Abfrage nur bei Bedarf.
- Rewarded Ads werden in den Store-Texten als nicht-personalisierte Fallback-Variante beschrieben, wenn kein ATT-Opt-in vorliegt.
- App Store Connect Privacy Questionnaire wird gegen die tatsächlich eingebundenen SDKs beantwortet, nicht nur gegen den eigenen App-Code.
- Google Mobile Ads und UMP-Privacy-Manifests sind vor der Einreichung gegen den Privacy Report eines echten iOS-Archives geprüft.
- Privacy-Details, Tracking-Angaben und Review Notes verweisen auf das Runbook [docs/runbooks/app-store-privacy-ads.md](/docs/runbooks/app-store-privacy-ads.md).
- App-Store-Connect-Fragebogen-Entwurf: [docs/runbooks/app-store-privacy-questionnaire.md](/docs/runbooks/app-store-privacy-questionnaire.md)

## Conversion Tracking

- Landing CTA Events (`landing_view`, `cta_click`, `testflight_request`).
- Trial-Start und Paid-Conversion im Analytics-Tool.

## Beta-Launch

- DACH-Testgruppe definiert
- Feedback-Kanal definiert
- Known-Issues-Liste vorbereitet
- Onboarding-Texte auf Deutsch geprüft
- Preview-Link und Mobile-Build wurden manuell gegengeprüft
