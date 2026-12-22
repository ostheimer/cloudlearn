import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, "..");
const template = execFileSync("tar", [
  "-xzOf", resolve(root, "node_modules/expo/template.tgz"), "package/ios/HelloWorld/AppDelegate.swift",
], { encoding: "utf8" });

function releaseConfig() {
  const script = "console.log(JSON.stringify(require('./app.config.js')({config: require('./app.json').expo})))";
  return JSON.parse(execFileSync(process.execPath, ["-e", script], {
    cwd: root,
    encoding: "utf8",
    env: { PATH: process.env.PATH, APP_VARIANT: "production", EAS_BUILD_PLATFORM: "ios",
      EXPO_PUBLIC_REVENUECAT_IOS_API_KEY: "appl_fixture123" },
  }));
}

async function generate(contents: string) {
  const config = releaseConfig();
  const plugin = config.plugins.find((entry: unknown) => entry === "./plugins/withIosScene.js");
  if (!plugin) return contents;
  const mod = require(resolve(root, plugin))(config).mods.ios.appDelegate;
  const result = await mod({ modRequest: { projectRoot: root }, modResults: { language: "swift", contents } });
  return result.modResults.contents;
}

describe("iOS-Start mit SDK 27 (#779)", () => {
  it("verbindet das einzige Fenster aus dem Manifest mit dem React-Start", async () => {
    const manifest = releaseConfig().ios.infoPlist.UIApplicationSceneManifest;
    expect(manifest?.UIApplicationSupportsMultipleScenes).toBe(false);
    const scenes = manifest.UISceneConfigurations.UIWindowSceneSessionRoleApplication;
    expect(scenes).toHaveLength(1);
    expect(scenes[0].UISceneDelegateClassName).toBe("$(PRODUCT_MODULE_NAME).SceneDelegate");
    const swift = await generate(template);
    expect(swift).toContain("class SceneDelegate: UIResponder, UIWindowSceneDelegate");
    expect(swift).not.toContain("UIWindow(frame:");
    expect(swift).toContain("UIWindow(windowScene:");
    expect(swift.match(/\.startReactNative\(/g)).toHaveLength(1);
    expect(swift.indexOf(".startReactNative(")).toBeGreaterThan(swift.indexOf("willConnectTo"));
    expect(await generate(swift)).toBe(swift);
  });

  it("übergibt eingehende Links beim Start und im laufenden Betrieb", async () => {
    const swift = await generate(template);
    expect(swift).toContain("connectionOptions.urlContexts");
    expect(swift).toContain("connectionOptions.userActivities");
    expect(swift).toContain("launchOptions[.url]");
    const forward = swift.indexOf("#if !DEBUG\n    forwardLinks()");
    expect(forward).toBeGreaterThan(0);
    expect(forward).toBeLessThan(swift.indexOf(".startReactNative("));
    expect(swift).toContain("continue userActivity: NSUserActivity");
    expect(swift).toContain("RCTLinkingManager.application");
  });

  it("startet den Expo Dev Launcher erst mit vorbereitetem React-Fenster", async () => {
    const swift = await generate(template);
    expect(swift).toContain("#if DEBUG\n    return true\n#else");
    expect(swift.indexOf("app.finishDevLaunch(")).toBeGreaterThan(swift.indexOf(".startReactNative("));
    expect(swift).toContain("super.application(application, didFinishLaunchingWithOptions: launchOptions)");
    expect(swift.lastIndexOf("forwardLinks()")).toBeGreaterThan(swift.indexOf("app.finishDevLaunch("));
  });

  it("bricht bei einer unbekannten Expo-Vorlage ab", async () => {
    await expect(generate(template.replace("UIWindow(frame:", "OtherWindow(frame:"))).rejects.toThrow(/Expo/);
  });
});
