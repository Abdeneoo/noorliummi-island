# Noorliummi Island

A living island at the top of your Windows desktop: media, notifications, the next prayer, the
adhan, dhikr and Qur'an radio. The Windows companion of [Noor Li Ummi](https://noorliummi.io)
(نور لأمي).

**Noorliummi Island is a modified version of [Nova Island](https://github.com/NOVA-TECH-KIT/nova-island)
by AmerTech**, used under the GNU GPL v3. All credit for the original app goes to its author. This
edition is not made, endorsed or supported by AmerTech; please do not send them questions about it.

## What is different from Nova Island
See [CHANGES.md](CHANGES.md) for the full list. In short:
- its own name, icon, publisher details, install location, settings folder and updates, so it can
  be installed beside Nova Island without either touching the other
- updates, news and the plugin list come from this project only
- the original app's donation and social links, and its list of other apps, are not included
- the companion is called Noor

## Install
Download `Noorliummi-Island-Setup-<version>.exe` from the
[releases](https://github.com/Abdeneoo/noorliummi-island/releases). Windows 10 or 11, 64-bit. The
installer is not code-signed yet, so Windows SmartScreen may ask before running it.

## Build
On Windows, with Rust (MSVC toolchain):

```
cd nova-next
cargo build --release -p nova-app
```

The installer: `powershell -ExecutionPolicy Bypass -File nova-next\installer\build.ps1` (needs
Python with Pillow and NSIS 3). Every push is also built by GitHub Actions
(`.github/workflows/build.yml`). The original README, with the layout of the code, is kept in
[docs/UPSTREAM_README.md](docs/UPSTREAM_README.md) and [nova-next/README.md](nova-next/README.md).

The adhan recordings are not in the repository; without them Settings asks for an adhan file.

## License
Free software under the [GNU General Public License v3.0](LICENSE). The source of every released
version is this repository at the release's tag.

- Copyright © 2026 Nova Island by AmerTech (the original app)
- Copyright © 2026 Noor Li Ummi (the changes in this edition)

The Qur'an font in `fonts/` (KFGQPC HAFS Uthmanic Script, King Fahd Glorious Quran Printing
Complex) is included unmodified under its own license, see
[fonts/KFGQPC-LICENSE.txt](fonts/KFGQPC-LICENSE.txt); it is not covered by the GPL. The Aref Ruqaa
font in `nova-next/assets/fonts/` is under the SIL Open Font License.

"Nova Island" and its logo belong to AmerTech and are not used by this edition.
