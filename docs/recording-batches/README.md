# Recording batches

Missing recordings from `docs/AUDIO_LIST.md`, in priority order.

- `batch-N.txt` — the Somali text on one line, ready to paste into a text-to-speech website.
- `batch-N-files.txt` — where each item goes, one path per line, in the **same order** as the text.

Every item ends with `.`, `!` or `?` (as it should be said). Quote marks are left out because they
are not spoken.

## Recording a batch and splitting it automatically
1. Paste `batch-N.txt` into the text-to-speech website. Set a pause of about **1 second** after each item.
2. Download it as **one mp3** for the whole batch.
3. Split it into the right files:
   ```bash
   npm run audio:split -- 6 ~/Downloads/batch6.mp3
   npm run audio:split -- 6 /mnt/c/Users/<you>/Downloads/batch6.mp3   # Windows Downloads, from WSL
   ```
   The script cuts at the longest pauses (one cut per item), so short pauses inside a sentence
   (after `,` `:` or in "Baa! Baa!") are not cut. It prints every file with its length.
4. Reload the app.

Good to know:
- It **never overwrites** existing files. Add `--force` to replace them.
- `--dry-run` shows the plan (lengths and cuts) without saving anything.
- If it says **not enough pauses**, or **the split may be wrong**, nothing is saved: record again
  with longer pauses. For a noisy recording, try `--noise -30`.
- Check the list it prints: a part that is much longer than the others usually holds two items.

These batches are a snapshot: after adding recordings, rebuild them so they only list what is still missing.

| Batch | What | Items | Characters |
|---|---|---|---|
| 1 | Weedho (phrases) | 16 | 251 |
| 2 | Erayada (letter words) + Midabada (color example words) | 29 | 195 |
| 3 | Xarfaha Ciyaar (letter quiz prompts) | 26 | 444 |
| 4 | Tuulada Geelo (village names + "Waxaad heshay...") | 15 | 224 |
| 5 | Sheeko: Geelo iyo ceelka | 19 | 594 |
| 6 | Sheeko: Geelo iyo waxarka lumay | 17 | 514 |
| 7 | Sheeko: Geelo iyo dugsiga | 17 | 628 |
| 8 | Isku dar (syllables) 1/5: ba … khaa | 42 | 190 |
| 9 | Isku dar (syllables) 2/5: khe … shee | 42 | 200 |
| 10 | Isku dar (syllables) 3/5: shi … fii | 42 | 204 |
| 11 | Isku dar (syllables) 4/5: fo … moo | 42 | 188 |
| 12 | Isku dar (syllables) 5/5: mu … yuu | 42 | 188 |
| 13 | Qayb: Xayawaanka | 13 | 170 |
| 14 | Qayb: Jirkayga | 19 | 198 |
| 15 | Qayb: Qoyskayga | 13 | 162 |
| 16 | Heerarka (levels) | 4 | 67 |
| 17 | Qayb: Xayawaanka | 33 | 415 |
