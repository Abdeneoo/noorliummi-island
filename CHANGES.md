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

## 1.0.3 (December 2026)
- The cards' dhikr, du'as and hadiths now come from noorliummi.io's data, word for word with their
  sources (Hisn al-Muslim, al-Qahtani's "Ad-Du'a min al-Kitab wa as-Sunnah", the Forty of al-Nawawi,
  the Forty Qudsi hadiths), written by `nova-next/tools/noorliummi-reminders.py`. The original
  app's dhikr and du'a texts are no longer included; its Qur'an verses are kept.
- Adhan: two public-domain recordings are built in (Makkah, and Makkah's Fajr), and Settings offers
  the public-domain adhans of noorliummi.io, downloaded when chosen.
- The request for a prayer also takes a turn in the idle pill and is shown in Settings.
- A theme in the colours of Noor Li Ummi (emerald and gold), the default for new installs.
- A left click on the tray icon, and Ctrl+Alt+I, bring back an island that was hidden.

## 1.0.4 (December 2026)
- Lessons: Settings › Noor Li Ummi lists the series of noorliummi.io (the Prophet's biography, the
  Companions, stories of the Qur'an and others); a lesson plays on the island from the lecturer's
  own podcast host, goes on to the next one, remembers where it stopped, and keeps playing after
  Settings is closed. For this the island's page may play media from any https address.
- Two desktop widgets: the request for a prayer, and a dhikr from Hisn al-Muslim that changes each hour.

## 1.0.5 (December 2026)
- Lessons: Pause, Resume and Stop in the tray menu; the radio stops when a lesson starts, and a
  lesson waits when the radio starts.
- Two more desktop widgets: the days left to Ramadan (Umm al-Qura calendar) and the Qibla's
  direction from the place the prayer times are for.
- A version raised on main is released by GitHub Actions by itself.

## 1.0.6 (December 2026)
- Quran Radio lists continuous recitation only: the reciters and the mixed recitations. The talk
  stations, tafsir, hadith, adhkar and translation stations of the plugin are not shown.
- Settings in the project's colours, and readable adhan and series lists.

## 1.0.7 (December 2026)
- Reminder cards: a long source line no longer runs into the progress bar.
- The Microsoft Store package (identity, location capability), built by GitHub Actions.

## 1.0.8 (December 2026)
- Quran Radio lists all of the plugin's stations again (1.0.6 had kept the recitation ones only).
- The Noor Li Ummi logo in the title bar of the Radio window.

## 1.0.9 (December 2026)
- Lessons are one click away: a Lessons button on the island beside the gear, and a Lessons entry
  at the top of the tray menu. Noor Li Ummi is the first page of Settings.

## 1.0.10 (December 2026)
- Updates install themselves: the first check is 15 seconds after the start and then every hour,
  and a downloaded update is installed a few seconds after it is offered (the app restarts),
  unless a lesson is playing.

## 1.0.11 (December 2026)
- Reminder cards are smaller, and each stays as long as its text takes to read (from 3 seconds up
  to the time set in Settings).

## 1.0.12 (December 2026)
- The prayer alert plays the opening of the adhan and fades out (20 seconds by default; the length
  and the whole adhan are choices in Settings). The adhan's sound is on by default.
- Updates are looked for every 10 minutes, and the tray menu has "Check for updates now".

## 1.0.13 (December 2026)
- The prayer alert reads "حان الآن موعد أذان" with the prayer's name.

## 1.0.14 (December 2026)
- The open island's top row was rebuilt: the tabs keep their room with any number of them (radio,
  tasks, downloads), the app's name gives way down to its dot, the bell shows only with news.
- The adhan's sound is off again by default: the prayer alert is its text and chime.

## 1.0.15 (December 2026)
- The prayer alert speaks: a voice says "حان الآن موعد أذان" and the prayer's name (on by default;
  Settings › Prayer & Dhikr). The voice was made with Lahajati (AI voice).

## 1.0.19 (December 2026)
- A light theme, "Noor Li Ummi light": cream, emerald and gold, with dark text over the island's
  views (Settings › Themes). The emerald theme stays the default.

## 1.0.18 (December 2026)
- Prayer: the alert before the adhan is set in Settings (0 to 60 minutes, 0: none), an iqama alert
  after the adhan (off until set), and a bar of the time passed towards the next prayer.
- Cards of the day, each once a day and each opening its page on noorliummi.io when clicked: morning
  adhkar after Fajr, evening adhkar after Asr (word for word from the site's Hisn al-Muslim), a
  Friday reminder of Surat al-Kahf, Hijri occasions the evening before (Umm al-Qura calendar), and
  the daily Qur'an wird. Each has its switch in Settings › Prayer & Dhikr.
- A "Hadith of the day" desktop widget (al-Nawawi's Forty and the Qudsi hadiths, with sources).
- A welcome page in Settings the first time: city, the spoken call, the adhan, themes, lessons.

## 1.0.17 (December 2026)
- A "Verse of the day" desktop widget: a verse of the Qur'an each day in the King Fahd Complex's
  Hafs font, with its surah and number (the verses of the app's own list, word for word).
- The Qur'an font's license file now ships inside the app with the font (free to use, copy and
  distribute; not to be sold or changed; the font is unmodified).
- The dhikr widget's text goes over several lines and gets smaller to fit instead of being cut.

## 1.0.16 (December 2026)
- A Lessons window of its own (the island's Lessons button and the tray menu open it): the series on
  the side, their lessons, and a player with back 15 s, forward 30 s, previous and next lesson.
- The lesson on the island itself: in the Music view when nothing else plays, with the same controls.
- The tray menu in Arabic (it follows the Settings language), right to left; Settings opens in Arabic.
- The tests run on a Cairo clock in CI, like the calendar fixtures.

## 1.0.20
- A city found only from the internet address (often the capital: all of Saudi Arabia shows as Riyadh) is
  marked «تقريبي — اضغط لاختيار مدينتك» on the prayer card; a click opens Settings on the city search.
  A city chosen by hand or found by Windows location is not marked.
- The prayer alert is always the spoken call «حان الآن موعد أذان …»; the adhan plays only if someone turns
  «Adhan sound» on by hand. The switch is a new setting (adhanManual, off), so an «on» saved by an older
  version (adhanSound) no longer replaces the call.
- Hadith of the day widget: taller (370×228, like the month widget is tall), so a hadith reads at
  13–16 px instead of shrinking to 11.5.
- Timer on the light theme: Start, the time, the ring and Focus in darker tones that read on cream.
- Settings, Radio and Lessons follow «نور لأمي الفاتح» when it is the chosen theme (cream, emerald, gold). Under
  any other theme they are unchanged (pixel-compared). Radio and Lessons read the theme when they open, through a
  new "theme-get" call that answers the theme's id only; Settings follows a change at once.
  A build check fails if a rule of pages/prefs/light-windows.css is not scoped to the light theme.
- nova-next/tests/prayer-alerts.mjs: the prayer alerts end to end on a fake clock (alert before, spoken call,
  iqama, prayerCall off, alerts off): 9/9 locally; run by hand (nova-next/tests/README.md).
- Tests: every hadith and verse of the widgets must be, character for character, a line of
  views/reminders-data.js (the file written from noorliummi.io's data).
- nova-next/tools/noorliummi-reminders.py reads the site's hadiths whether their line breaks are
  <br> (before 16 December 2026) or newlines (since); its output is unchanged.

## Not changed yet
- Plugins and news are still checked against the original author's signing key, so the two
  built-in plugins (Quran Radio, Tasks) work exactly as he published them, and nothing else can be
  installed until this edition has a key of its own.
