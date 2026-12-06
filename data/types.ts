// The name of a recording, relative to assets/audio/ and without extension,
// e.g. "letters/b" → assets/audio/letters/b.mp3.
// If that file does not exist yet, the app simply stays silent.
// Run `npm run audio` after adding recordings (see docs/AUDIO_LIST.md).
export type AudioKey = string;

// The name of a drawing in components/illustrations/pictures.ts.
// Data files point to a drawing by name, so content stays separate from art.
export type IllustrationName =
  // letter example words
  | 'bisad'
  | 'tufaax'
  | 'jiir'
  | 'xidig'
  | 'khudaar'
  | 'digaag'
  | 'rah'
  | 'saacad'
  | 'shimbir'
  | 'dheg'
  | 'caano'
  | 'geel'
  | 'faras'
  | 'qalin'
  | 'kubad'
  | 'libaax'
  | 'moos'
  | 'nal'
  | 'wan'
  | 'hooyo'
  | 'yaxaas'
  | 'aabbe'
  | 'eey'
  | 'ilig'
  | 'oday'
  | 'ukun'
  // counting animals (geel and shimbir are shared with the letters)
  | 'ri'
  // color example objects (tufaax, moos and caano are shared with the letters)
  | 'biyo'
  | 'geed'
  | 'habeen'
  // Geelo's village (geed, geel, ri, shimbir and faras are shared)
  | 'aqal'
  | 'ceel'
  | 'ubax'
  | 'dugsi'
  // Phase 8 categories (Xayawaanka, Jirkayga, Qoyskayga)
  | 'lo'
  | 'maroodi'
  | 'madax'
  | 'indho'
  | 'san'
  | 'af'
  | 'gacan'
  | 'cag'
  | 'timo'
  | 'calool'
  | 'wiil'
  | 'gabar'
  | 'ayeeyo'
  | 'ilmo'
  // Xayawaanka levels 2–3 (digaag, yaxaas and rah are shared with the letters)
  | 'dameer'
  | 'ido'
  | 'geri'
  | 'daanyeer'
  | 'shabeel'
  | 'dawaco'
  | 'dhurwaa'
  | 'mas'
  | 'kalluun'
  | 'bakayle'
  | 'gorayo'
  | 'balanbaalis'
  | 'shinni'
  | 'qudhaanjo'
  | 'gorgor';

// Geelo's moods (drawn in components/geelo/geeloArt.ts). Listed here so
// content files (like stories) can use them without importing components.
export type GeeloMoodName = 'idle' | 'happy' | 'cheer' | 'thinking' | 'encourage' | 'wave' | 'sleep';
