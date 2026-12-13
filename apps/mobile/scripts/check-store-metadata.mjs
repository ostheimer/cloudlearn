import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "../../..");

const files = {
  fillIn: path.join(repoRoot, "docs/runbooks/app-store-connect-fill-in.md"),
  metadata: path.join(repoRoot, "docs/aso/store-metadata-draft.md"),
  asoChecklist: path.join(repoRoot, "docs/aso/checklist.md"),
  reviewNotes: path.join(repoRoot, "docs/runbooks/app-store-review-notes.md"),
  screenshots: path.join(repoRoot, "docs/screens/app-store/README.md"),
  productIdentities: path.join(repoRoot, "docs/runbooks/product-identities.md"),
};

const expected = {
  appName: "clearn – KI-Karteikarten",
  bundleId: "app.clearn",
  sku: "app.clearn",
  appStoreConnectAppId: "6766691399",
  category: "Bildung",
  provider: "Andreas Ostheimer",
  supportUrl: "https://clearn-web.vercel.app/support",
  marketingUrl: "https://clearn-web.vercel.app",
  privacyUrl: "https://clearn-web.vercel.app/privacy",
  impressumUrl: "https://clearn-web.vercel.app/impressum",
  subtitleDe: "Fotografieren, lernen, merken",
  subtitleEn: "Turn notes into flashcards",
  promotionDe:
    "Fotografiere deine Schulunterlagen und lass die KI daraus Karteikarten erstellen. Spare Zeit bei der Vorbereitung und lerne gezielt für deine nächste Prüfung.",
  productIds: [
    "ai.clearn.pro.monthly",
    "ai.clearn.pro.annual",
    "ai.clearn.lifetime",
  ],
  entitlements: ["pro", "lifetime"],
  requiredReviewPhrases: [
    "ohne Konto",
    "E-Mail/Passwort",
    "Apple Sign-In",
    "Google Sign-In",
    "Neues Passwort setzen",
    "ATT-Opt-in",
    "Konto-Löschung",
  ],
  screenshotIds: ["01-foto", "02-vorschau", "03-lernarten", "04-quiz", "05-fortschritt", "06-bibliothek"],
};

const maxLengths = {
  subtitle: 30,
  promotion: 170,
  keywords: 100,
  description: 4000,
};

const docs = {};
const failures = [];

function readDoc(label, filePath) {
  if (!fs.existsSync(filePath)) {
    record(false, `${label} exists`, path.relative(repoRoot, filePath));
    return "";
  }

  record(true, `${label} exists`, path.relative(repoRoot, filePath));
  // Normalize CRLF → LF: on a Windows checkout the docs have \r\n line
  // endings, which silently breaks every \n-anchored regex below (each
  // capture would need to match a stray \r first) and made this script
  // report "missing" for content that was actually written and correct.
  return fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
}

function record(ok, label, detail) {
  const prefix = ok ? "OK" : "INVALID";
  const suffix = detail ? ` — ${detail}` : "";
  console.log(`${prefix}: ${label}${suffix}`);
  if (!ok) failures.push(label);
}

function includesAll(label, text, values) {
  for (const value of values) {
    record(text.includes(value), `${label} contains ${value}`);
  }
}

function extractCodeBlock(text, heading) {
  const escapedHeading = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = text.match(
    new RegExp(`### ${escapedHeading}\\n\\n\\\`\\\`\\\`text\\n([\\s\\S]*?)\\n\\\`\\\`\\\``),
  );
  return match?.[1]?.trim() ?? "";
}

function extractPlainSection(text, sectionHeading, languageHeading) {
  const escapedSection = sectionHeading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedLanguage = languageHeading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const section = text.match(
    new RegExp(`## ${escapedSection}\\n([\\s\\S]*?)(?:\\n## |$)`),
  )?.[1];
  if (!section) return "";

  return (
    section
      .match(new RegExp(`### ${escapedLanguage}\\n\\n([\\s\\S]*?)(?:\\n### |$)`))?.[1]
      ?.trim() ?? ""
  );
}

function extractPlainBulletList(text, sectionHeading, languageHeading) {
  return extractPlainSection(text, sectionHeading, languageHeading)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim());
}

function checkLength(label, value, max) {
  record(value.length > 0, `${label} is present`);
  record(value.length <= max, `${label} fits App Store limit`, `${value.length}/${max}`);
}

function checkNoForbiddenDraftWords(label, value) {
  const forbidden = ["TODO", "TBD", "Lorem", "Scaffold", "Preview funktioniert"];
  for (const word of forbidden) {
    record(!value.includes(word), `${label} has no ${word}`);
  }
}

console.log("Store metadata readiness");
console.log("");

for (const [label, filePath] of Object.entries(files)) {
  docs[label] = readDoc(label, filePath);
}

console.log("");
console.log("Canonical App Store Connect values");
console.log("");

for (const [label, value] of [
  ["App name", `App-Name: \`${expected.appName}\``],
  ["Bundle ID", `Bundle ID: \`${expected.bundleId}\``],
  ["SKU", `SKU: \`${expected.sku}\``],
  ["ASC app ID", `App Store Connect App ID: \`${expected.appStoreConnectAppId}\``],
  ["Category", `Kategorie: ${expected.category}`],
  ["Provider", `Anbieter/Verkäufername: ${expected.provider}`],
  ["Support URL", `Support-URL: \`${expected.supportUrl}\``],
  ["Marketing URL", `Marketing-URL: \`${expected.marketingUrl}\``],
  ["Privacy URL", `Datenschutz-URL: \`${expected.privacyUrl}\``],
  ["Impressum URL", `Impressum/Kontakt: \`${expected.impressumUrl}\``],
]) {
  record(docs.fillIn.includes(value), label, value);
}

const copyrightValue = docs.fillIn.match(/^- Copyright: `([^`]+)`$/m)?.[1] ?? "";
record(Boolean(copyrightValue), "Copyright is present");
record(
  /^\d{4}\s+\S/.test(copyrightValue) &&
    !/[<>]|offen|festlegen|rechteentstehung|todo|tbd/i.test(copyrightValue),
  "Copyright owner is resolved before submission",
  copyrightValue || "missing",
);

includesAll("Product identities", docs.productIdentities, [
  expected.provider,
  expected.bundleId,
  expected.marketingUrl,
  "clearn://auth",
  `${expected.marketingUrl}/auth/confirm`,
]);

console.log("");
console.log("Localized metadata fields");
console.log("");

const fillInSubtitle = extractCodeBlock(docs.fillIn, "Untertitel");
const fillInPromotion = extractCodeBlock(docs.fillIn, "Werbetext");
const fillInDescription = extractCodeBlock(docs.fillIn, "Beschreibung");
const fillInKeywords = extractCodeBlock(docs.fillIn, "Keywords");
const draftSubtitleDe = extractPlainSection(docs.metadata, "Untertitel", "Deutsch");
const draftSubtitleEn = extractPlainSection(docs.metadata, "Untertitel", "Englisch");
const draftPromotionDe = extractPlainSection(docs.metadata, "Promotion Text", "Deutsch");
const screenshotCaptions = extractCodeBlock(docs.fillIn, "Captions")
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);
const draftScreenshotCaptions = extractPlainBulletList(
  docs.metadata,
  "Screenshot-Captions",
  "Deutsch",
);

record(fillInSubtitle === expected.subtitleDe, "German subtitle matches release copy");
record(draftSubtitleDe === expected.subtitleDe, "Draft German subtitle matches fill-in pack");
record(draftSubtitleEn === expected.subtitleEn, "Draft English subtitle is present");
record(fillInPromotion === expected.promotionDe, "German promotion text matches release copy");
record(draftPromotionDe === expected.promotionDe, "Draft German promotion text matches fill-in pack");

checkLength("German subtitle", fillInSubtitle, maxLengths.subtitle);
checkLength("German promotion text", fillInPromotion, maxLengths.promotion);
const keywordBytes = Buffer.byteLength(fillInKeywords, "utf8");
record(keywordBytes <= maxLengths.keywords, "German keyword bytes", `${keywordBytes}/100`);
record(fillInKeywords.split(",").every(word => [...word].length > 2), "German keywords have at least three characters each");
record(docs.metadata.includes(`- Deutsch: \`${expected.appName}\``), "German name matches draft");
checkLength("German name", expected.appName, 30);
record(docs.metadata.includes(`## Keywords — Deutsch\n\n${fillInKeywords}\n\n## `), "German keywords match draft");
record(docs.metadata.includes(`## Lange Beschreibung — Deutsch\n\n${fillInDescription}\n\n## `), "German description matches draft");
includesAll("German description", fillInDescription, [
  "clearn Pro", "clearn Lifetime", "Wiederholung", expected.privacyUrl, `${expected.marketingUrl}/terms`,
]);
checkLength("German description", fillInDescription, maxLengths.description);

record(!/\s/.test(fillInKeywords), "German keywords have no whitespace");
record(fillInKeywords.includes("prüfung"), "German keywords use real umlaut");
record(fillInDescription.includes("fällige Karten"), "German description uses real umlaut");
record(fillInDescription.includes("ohne Konto"), "Description explains guest mode");
record(fillInDescription.includes("Konto erforderlich"), "Description explains account requirement");
record(fillInDescription.includes("Face ID"), "Description mentions Face ID");
record(fillInDescription.includes("PDFs"), "Description mentions PDF scope");
checkNoForbiddenDraftWords("Store fill-in metadata", fillInDescription);

record(screenshotCaptions.length === 6, "Fill-in pack has six screenshot captions");
record(draftScreenshotCaptions.length === 6, "Draft has six German screenshot captions");
record(new Set(screenshotCaptions).size === 6, "German captions are distinct");
for (const [index, id] of expected.screenshotIds.entries()) {
  const caption = screenshotCaptions[index];
  record(draftScreenshotCaptions[index] === caption, `Draft matches caption ${index + 1}: ${caption}`);
  record(
    docs.screenshots.includes(`| [${id}](ios/de-DE/${id}.png) | ${caption} |`),
    `${id} matches the caption in the screenshot list`,
  );
}

console.log("");
console.log("Review notes and product consistency");
console.log("");

includesAll("Fill-in pack", docs.fillIn, expected.productIds);
includesAll("Review notes", docs.reviewNotes, expected.productIds);
includesAll("Review notes", docs.reviewNotes, expected.entitlements);
includesAll("Review notes", docs.reviewNotes, expected.requiredReviewPhrases);
const adsMode = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "apps/mobile/ads-mode.json"), "utf8"),
);
if (adsMode.realAdsEnabled === false) {
  for (const [label, text] of [["Review notes", docs.reviewNotes], ["Fill-in pack", docs.fillIn]]) {
    record(text.includes("REAL_ADS_ENABLED=false"), `${label} documents disabled ads release`);
    record(
      !/Rewarded Ads sind Teil des Launch-Scopes|zeigt die App nur nicht-personalisierte Rewarded Ads/.test(text),
      `${label} does not promise ads while disabled`,
    );
  }
}
record(docs.reviewNotes.includes("<REVIEW_EMAIL>"), "Review notes keep review email placeholder");
record(docs.reviewNotes.includes("<REVIEW_PASSWORD>"), "Review notes keep review password placeholder");
record(docs.fillIn.includes("<REVIEW_EMAIL>"), "Fill-in pack keeps review email placeholder");
record(docs.fillIn.includes("<REVIEW_PASSWORD>"), "Fill-in pack keeps review password placeholder");

console.log("");
console.log("Screenshot workflow");
console.log("");

includesAll("Screenshot README", docs.screenshots, expected.screenshotIds);
record(docs.screenshots.includes("1320 x 2868"), "Screenshot README documents final size");
record(docs.screenshots.includes("echte Umlaute"), "Screenshot README requires real German umlauts");
record(docs.asoChecklist.includes("Store-Metadata-Entwurf"), "ASO checklist links metadata draft");
record(docs.asoChecklist.includes("App-Store-Connect-Ausfüllpaket"), "ASO checklist links fill-in pack");

console.log("");
if (failures.length === 0) {
  console.log("Store metadata is ready to copy into App Store Connect.");
  process.exit(0);
}

console.log("Store metadata readiness is blocked by:");
for (const failure of failures) {
  console.log(`- ${failure}`);
}

process.exit(1);
