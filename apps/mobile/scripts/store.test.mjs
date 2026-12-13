import { expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { readFileSync, readdirSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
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

it("erkennt auch in beiden Textquellen gemeinsam vertauschte Bildtitel", () => {
  const root = new URL("../../../", here);
  const temp = mkdtempSync(join(tmpdir(), "clearn-store-"));
  const checker = "apps/mobile/scripts/check-store-metadata.mjs";
  try {
    for (const file of [
      checker, "apps/mobile/ads-mode.json", "docs/screens/app-store/README.md",
      "docs/aso/checklist.md", "docs/aso/store-metadata-draft.md",
      "docs/runbooks/app-store-connect-fill-in.md", "docs/runbooks/app-store-review-notes.md",
      "docs/runbooks/product-identities.md",
    ]) {
      let text = readFileSync(new URL(file, root), "utf8");
      if (file.endsWith("draft.md") || file.endsWith("fill-in.md")) {
        text = text.replace(/Lerne auf deine Art|Teste dein Wissen/g, title =>
          title === "Lerne auf deine Art" ? "Teste dein Wissen" : "Lerne auf deine Art");
      }
      const target = join(temp, file);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text);
    }
    const report = spawnSync(process.execPath, [join(temp, checker)], { encoding: "utf8" });
    expect(report.status).toBe(1);
    expect(report.stdout).toContain("INVALID: 03-lernarten");
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
