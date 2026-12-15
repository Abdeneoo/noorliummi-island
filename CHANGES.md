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

## 1.0.1 (December 2026)
- Reminder cards stay 5 seconds by default (it was 30), and the setting starts at 5.
- A new kind of card, Hadith: the hadiths of the Forty of al-Nawawi that fit a card, word for word
  with the narrator and the source, as on noorliummi.io. It has its own switch in Settings.
- Settings › Noor Li Ummi: the site's sections (the Prophet's biography, lesson series, Qur'an,
  adhkar, du'as, hadith, radio, athar pages), each opening in the browser.
- The city is found by Windows' location service first, named through bigdatacloud.net; IP
  geolocation remains the fallback.
- Every reminder card carries a line asking for a prayer for the founder's mother.
- "Show on the taskbar" can be switched on (Nova Island 1.8.7 kept it off as "Coming soon"). It is
  marked experimental.

## 1.0.2 (December 2026)
- Reminder cards are shorter: smaller text sizes.

## Not changed yet
- Plugins and news are still checked against the original author's signing key, so the two
  built-in plugins (Quran Radio, Tasks) work exactly as he published them, and nothing else can be
  installed until this edition has a key of its own.
- The Microsoft Store manifest has placeholder publisher values; no Store package is built.
