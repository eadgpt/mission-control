# Mission Control

Live site: https://eadgpt.github.io/mission-control/

One page that links to all my apps, drawn as an airport flip board ("Now Boarding").
The letters flip into place, the clock runs on Singapore time, and the status
column shows when each app was last updated. Tap a row to open the app, or its arrow for details.

| Flight | App | Website |
| --- | --- | --- |
| CR 001 | Changi Routes | https://eadgpt.github.io/changi-routes/ |
| RP 027 | Changi Route Pulse | https://eadgpt.github.io/changi-route-pulse/ |
| OA 310 | OTA Atlas | https://eadgpt.github.io/ota-atlas/ |
| CM 336 | China Map Trainer | https://eadgpt.github.io/china-map/ |
| MT 130 | Mandarin Talk | https://eadgpt.github.io/MandarinTalk/ |

Buttons at the top: colour (Auto, Light, Dark), Motion or Still, and text size (A− / A+).
The page remembers your choices on each device.

## How it works

- **Dates** come from GitHub's public commit list for each app, checked at most every 30 minutes. If GitHub can't be
  reached, the board shows the last dates it knows. **NEW** means changed by hand in the last 7 days; the daily news
  robot doesn't count.
- **On a phone**, use Share > Add to Home Screen. The board then opens full screen and works offline.
- **Motion** plays a short takeoff before an app opens. **Still** turns it off.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page; there is nothing to build |
| `sw.js` | Keeps an offline copy |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png` | Home-screen name and icon |
