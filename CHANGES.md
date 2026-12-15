# Changes from Nova Island

Noorliummi Island is based on Nova Island by AmerTech, commit `e237e92` (15 November 2026, the
source of Nova Island 1.8.7), under the GNU GPL v3. This file lists what this edition changes, as
the license asks of modified versions.

## 1.0.0 (December 2026)
- Name: "Nova Island" became "Noorliummi Island" everywhere the app shows or stores a name: window
  titles, the tray, Settings, the installer, the Pictures folder, the user agent.
- The companion "Nova" is called "Noor" (نور in Arabic) in the texts of the island and Settings.
- Icon: the Noor Li Ummi logo, in the app, the installer and the Store tiles.
- Its own identity on the PC, so it never shares anything with an installed Nova Island: settings
  in `%APPDATA%\noorliummi-island`, its own WebView2 and updater folders, single-instance lock,
  window classes, start-with-Windows entry and "Installed apps" entry.
- Publisher details: "Noor Li Ummi" (with the original copyright kept in the file's version info).
- Updates come from this repository's releases; the news feed and the plugin list point to this
  project. `news.json` is empty.
- Settings › Support: links to noorliummi.io, this source code and the original app. The original
  app's Ko-fi, InstaPay, Facebook and Telegram links are removed, with the code that allowed them
  in news items.
- Settings › More (the original author's other apps) is removed.
- The original project's website (`site/`) and promotional material (`promo/`) are not included.
- Version numbering starts again at 1.0.0.
- A GitHub Actions workflow builds the app and the installer on Windows.

## Not changed yet
- Plugins and news are still checked against the original author's signing key, so the two
  built-in plugins (Quran Radio, Tasks) work exactly as he published them, and nothing else can be
  installed until this edition has a key of its own.
- The Microsoft Store manifest has placeholder publisher values; no Store package is built.
