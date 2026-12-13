import { expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = new URL(".", import.meta.url);
const folder = new URL("../../../docs/screens/app-store/ios/de-DE/", here);

it("prüft die deutschen Store-Felder und sechs Bildtitel", () => {
  const report = spawnSync(process.execPath, [
    fileURLToPath(new URL("check-store-metadata.mjs", here)),
  ], { encoding: "utf8" });
  expect(report.stdout).toContain("clearn – KI-Karteikarten");
  expect(report.stdout).toContain("Behalte deinen Fortschritt im Blick");
  expect(report.status, report.stdout).toBe(0);
});

it("enthält sechs unterschiedliche RGB-Dateien in der richtigen Reihenfolge", async () => {
  const files = readdirSync(folder).filter(name => !name.startsWith(".")).sort();
  expect(files).toEqual(["01-foto.png", "02-vorschau.png", "03-lernarten.png",
    "04-quiz.png", "05-fortschritt.png", "06-bibliothek.png"]);
  const images = files.map(name => readFileSync(new URL(name, folder)));
  for (const [index, image] of images.entries()) {
    expect(images.slice(0, index).some(other => other.equals(image))).toBe(false);
    expect(await sharp(image).metadata()).toMatchObject({
      format: "png", width: 1320, height: 2868, channels: 3, space: "srgb", hasAlpha: false,
    });
  }
});
