# Baro & Ciyaar

A Somali learning game for children aged 3–9 (letters, numbers, colors), with Geelo the baby camel.
See `CLAUDE.md` for the project rules.

## Run it
```bash
npm install
npm start          # then scan the QR code with Expo Go on your phone
```

## Useful scripts
- `npm run audio` — after adding recordings to `assets/audio/` (see `docs/AUDIO_LIST.md`)
- `npm run icons` — rebuild the app icon and splash image from Geelo's drawing
- `npx expo lint` and `npx tsc --noEmit` — check the code

## Making the audio with Azure (Somali voice)
`npm run audio:generate` creates every missing recording in `docs/AUDIO_LIST.md` with
Azure's Somali voice **so-SO-UbaxNeural** (a little slower than normal). It never
overwrites a file that already exists, so your own recordings are safe.

One-time setup:
1. In the Azure portal, create a **Speech** resource (the free F0 tier is enough to start).
2. Open it → **Keys and Endpoint**. Copy **KEY 1** and the **Location/Region** (e.g. `westeurope`).
3. In the project folder, copy `.env.example` to `.env` and fill in both values.
   `.env` is in `.gitignore` — it stays on your computer and is never committed.

Then:
```bash
npm run audio:generate                         # everything that is missing
npm run audio:generate -- --only stories       # one folder: letters, words, phrases, prompts, syllables, numbers, colors, stories
npm run audio:generate -- --force letters/b    # make one file again
npm run audio:generate -- --dry-run            # only show what would be made
```
Reload the app afterwards to hear the new sounds.
