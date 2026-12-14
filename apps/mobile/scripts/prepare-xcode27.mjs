// Nur für den lokalen Xcode-27-Build mit RevenueCat 5.57.1.
// Das öffentliche init im Datentyp verhindert ein gleichnamiges, von Swift
// generiertes init. Signatur, Verfügbarkeit und Implementierung bleiben gleich.
import { createHash } from "node:crypto";
import { readFileSync, renameSync, writeFileSync } from "node:fs";

const source = new URL("../ios/Pods/RevenueCat/Sources/Paywalls/PaywallColor.swift", import.meta.url);
const original = "7d5eb572233ad587841d61be7294b32583d35724be6aa39006982d298774c511";
const compatible = "11e52ac4af673cfd32ca705fe692be50efbe02f5ed0438f84380b2dee126fd16";
const sha = (s) => createHash("sha256").update(s).digest("hex");
const swift = readFileSync(source, "utf8");
if (sha(swift) !== compatible) {
  if (sha(swift) !== original) throw new Error("Unbekannter Pod-Stand. Keine Änderung.");
  const from = swift.indexOf("    /// Creates a color from a Hex");
  const until = swift.indexOf("        #if canImport(UIKit)", from);
  const to = swift.indexOf("    /// The underlying SwiftUI");
  const result = swift.slice(0, to) + swift.slice(from, until) + swift.slice(to, from) + swift.slice(until);
  if (sha(result) !== compatible) throw new Error("Unerwartetes Ergebnis. Keine Änderung.");
  // Atomarer Austausch in der Build-Kopie. Keine Änderung am CocoaPods-Cache.
  const temp = new URL("PaywallColor.swift.tmp", source);
  writeFileSync(temp, result, { flag: "wx" });
  renameSync(temp, source);
}
console.log("RevenueCat 5.57.1 für Xcode 27 geprüft.");
