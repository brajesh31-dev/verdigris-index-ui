# Verification

```sh
npm ci
npm test
npm run build
npx playwright install chromium # only if Chromium is not installed already
npm run test:browser
```

Use the system/browser path via `CHROMIUM_BIN` where appropriate. The source has no runtime dependency. The browser suite exercises real keyboard, drag, Escape, touch cancellation and reduced motion at 390px, plus the tag editor’s add/rename/cancel/remove and isolated route registration. Set `VERDIGRIS_EVIDENCE` to write captured poses to a directory outside the checkout. The package suite packs and installs all three standalone artifacts and the umbrella offline.
