// Wird beim Expo-Prebuild in AppDelegate.swift eingefügt.
#if DEBUG
// Der Expo Dev Launcher benötigt zuerst das Fenster und die vorbereitete React-Ansicht.
extension AppDelegate {
  func finishDevLaunch(_ options: [UIApplication.LaunchOptionsKey: Any]) {
    _ = super.application(.shared, didFinishLaunchingWithOptions: options)
  }
}
#endif

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  private var app: AppDelegate {
    UIApplication.shared.delegate as! AppDelegate
  }

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene else { return }

    func forwardLinks() {
      self.scene(scene, openURLContexts: connectionOptions.urlContexts)
      for activity in connectionOptions.userActivities {
        self.scene(scene, continue: activity)
      }
    }

    // Expo Router liest die URL synchron beim ersten Rendern.
#if !DEBUG
    forwardLinks()
#endif

    // Bei erneuter Verbindung derselben App die React-Laufzeit weiterverwenden.
    if let existing = app.window {
      existing.windowScene = windowScene
      window = existing
      existing.makeKeyAndVisible()
    } else {
      let mainWindow = UIWindow(windowScene: windowScene)
      window = mainWindow
      app.window = mainWindow

      // React Native 0.81 liest getInitialURL aus den Startoptionen.
      var launchOptions: [UIApplication.LaunchOptionsKey: Any] = [:]
      if let url = connectionOptions.urlContexts.first?.url ??
          connectionOptions.userActivities.first(where: { $0.activityType == NSUserActivityTypeBrowsingWeb })?.webpageURL {
        launchOptions[.url] = url
      }
      app.reactNativeFactory?.startReactNative(
        withModuleName: "main", in: mainWindow, launchOptions: launchOptions)
#if DEBUG
      app.finishDevLaunch(launchOptions)
#endif
    }
#if DEBUG
    forwardLinks()
#endif
  }

  func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) {
    for context in contexts {
      var options: [UIApplication.OpenURLOptionsKey: Any] = [.openInPlace: context.options.openInPlace]
      options[.sourceApplication] = context.options.sourceApplication
      options[.annotation] = context.options.annotation
      _ = app.application(.shared, open: context.url, options: options)
    }
  }

  func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
    _ = app.application(.shared, continue: userActivity, restorationHandler: { _ in })
  }

  func sceneDidBecomeActive(_ scene: UIScene) { app.applicationDidBecomeActive(.shared) }
  func sceneWillResignActive(_ scene: UIScene) { app.applicationWillResignActive(.shared) }
  func sceneWillEnterForeground(_ scene: UIScene) { app.applicationWillEnterForeground(.shared) }
  func sceneDidEnterBackground(_ scene: UIScene) { app.applicationDidEnterBackground(.shared) }
}
