# Page tests (run by hand, not in CI yet)

`prayer-alerts.mjs`: the prayer alerts end to end in Chrome on a fake clock with made-up prayer times
(before the adhan, the spoken call, iqama, the switches). No network and no real data.

```
# the pages as the app serves them
mkdir /tmp/pages && git archive HEAD | tar -x -C /tmp/pages
cp -r nova-next/pages/. /tmp/pages/
(cd nova-next && cargo build -p nova-assets) && cp -r nova-next/target/debug/build/nova-assets-*/out/patched/. /tmp/pages/
npm i puppeteer-core
node nova-next/tests/prayer-alerts.mjs /tmp/pages "C:\Program Files\Google\Chrome\Application\chrome.exe"
```
