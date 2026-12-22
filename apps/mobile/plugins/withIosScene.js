/* eslint-disable @typescript-eslint/no-require-imports -- Expo lädt Plugins als CommonJS. */
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { withAppDelegate } = require("expo/config-plugins");

// Expo SDK 54 erzeugt das Fenster noch vor der ersten Szene. Bei einem
// Vorlagenwechsel die native Unterstützung prüfen, bevor wir weiter patchen.
const legacyStart = `#if os(iOS) || os(tvOS)
    window = UIWindow(frame: UIScreen.main.bounds)
    factory.startReactNative(
      withModuleName: "main",
      in: window,
      launchOptions: launchOptions)
#endif

    return super.application(application, didFinishLaunchingWithOptions: launchOptions)`;

const sceneStart = `#if DEBUG
    return true
#else
    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
#endif`;

module.exports = function withIosScene(config) {
  return withAppDelegate(config, (mod) => {
    const file = mod.modResults;
    const scene = readFileSync(join(__dirname, "SceneDelegate.swift"), "utf8").trim();
    if (file.contents.endsWith(scene + "\n") && !file.contents.includes(legacyStart)) return mod;
    if (file.language !== "swift" || file.contents.split(legacyStart).length !== 2 ||
        file.contents.includes("class SceneDelegate")) {
      throw new Error("Unbekannte Expo-AppDelegate-Vorlage. iOS-Szenenstart prüfen (#779).");
    }
    file.contents = file.contents.replace(legacyStart, sceneStart).trimEnd() + "\n\n" + scene + "\n";
    return mod;
  });
};
