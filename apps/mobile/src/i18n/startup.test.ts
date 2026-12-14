import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { i18n, initializeI18n } from "./index";

const device = vi.hoisted(() => ({ OS: "ios", settings: {} as Record<string, unknown> }));
vi.mock("react-native", () => ({
  Platform: device,
  Settings: { get: (name: string) => device.settings[name] },
}));

describe("Sprache beim App-Start", () => {
  beforeEach(() => {
    device.OS = "ios";
    device.settings = {};
  });

  it.each([
    [["en-GB", "de-AT"], "de_AT", "en", "Library"],
    [["de-AT", "en-US"], "en_US", "de", "Bibliothek"],
    [["fr", "EN_us"], "fr_FR", "en", "Library"],
    [["it"], "it_IT", "de", "Bibliothek"],
    [[null, "english"], "de_AT", "de", "Bibliothek"],
    [undefined, "en_CA", "en", "Library"],
    [undefined, undefined, "de", "Bibliothek"],
  ] as const)("iOS %j vor Regionsformat %s", (languages, locale, expected, library) => {
    device.settings = { AppleLanguages: languages, AppleLocale: locale };
    initializeI18n();
    expect(i18n.language).toBe(expected);
    expect(i18n.t("library.title")).toBe(library);
  });

  it("respektiert eine explizite Vorgabe", () => {
    device.settings = { AppleLanguages: ["en-US"] };
    initializeI18n("de");
    expect(i18n.language).toBe("de");
  });

  it("belässt andere Plattformen auf Deutsch", () => {
    device.OS = "android";
    device.settings = { AppleLanguages: ["en-US"] };
    initializeI18n();
    expect(i18n.language).toBe("de");
  });
});

it("trennt Lernmodus in der Navigation vom Deck-Titel im Inhalt", () => {
  const view = readFileSync(new URL("../../app/deck-review/[id].tsx", import.meta.url), "utf8");
  expect(view).toContain('title: t("deck.flashcards")');
  expect(view).not.toContain('title: title ?? t("deck.flashcards")');
});
