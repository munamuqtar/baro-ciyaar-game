import { engineCategory, item } from './types';

// Xayawaanka (animals). Word lists approved by the owner (2026-12-06).
const C = 'xayawaanka';

export const xayawaanka = engineCategory({
  id: C,
  title: 'Xayawaanka',
  color: 'tree',
  ages: ['3-5', '6-9'],
  art: { picture: 'libaax' },
  quizTarget: 'silhouette',
  intro: { text: 'Xayawaanka', audio: `categories/${C}/title` },
  levels: [
    [
      item(C, 'geel', 'geel', 'geel', 'geela'),
      item(C, 'libaax', 'libaax', 'libaax', 'libaaxa'),
      item(C, 'ari', 'ari', 'ri', 'ariga'),
      item(C, 'lo', "lo'", 'lo', "lo'da"),
      item(C, 'faras', 'faras', 'faras', 'faraska'),
      item(C, 'eey', 'eey', 'eey', 'eeyga'),
      item(C, 'bisad', 'bisad', 'bisad', 'bisadda'),
      item(C, 'shimbir', 'shimbir', 'shimbir', 'shimbirta'),
      item(C, 'maroodi', 'maroodi', 'maroodi', 'maroodiga'),
      item(C, 'jiir', 'jiir', 'jiir', 'jiirka'),
    ],
    [
      item(C, 'dameer', 'dameer', 'dameer', 'dameerka'),
      item(C, 'digaag', 'digaag', 'digaag', 'digaagga'),
      item(C, 'ido', 'ido', 'ido', 'idaha'),
      item(C, 'geri', 'geri', 'geri', 'geriga'),
      item(C, 'daanyeer', 'daanyeer', 'daanyeer', 'daanyeerka'),
      item(C, 'shabeel', 'shabeel', 'shabeel', 'shabeelka'),
      item(C, 'dawaco', 'dawaco', 'dawaco', 'dawacada'),
      item(C, 'dhurwaa', 'dhurwaa', 'dhurwaa', 'dhurwaaga'),
      item(C, 'yaxaas', 'yaxaas', 'yaxaas', 'yaxaaska'),
      item(C, 'mas', 'mas', 'mas', 'maska'),
    ],
    [
      item(C, 'kalluun', 'kalluun', 'kalluun', 'kalluunka'),
      item(C, 'rah', 'rah', 'rah', 'raha'),
      item(C, 'bakayle', 'bakayle', 'bakayle', 'bakaylaha'),
      item(C, 'gorayo', 'gorayo', 'gorayo', 'gorayada'),
      item(C, 'balanbaalis', 'balanbaalis', 'balanbaalis', 'balanbaalista'),
      item(C, 'shinni', 'shinni', 'shinni', 'shinnida'),
      item(C, 'qudhaanjo', 'qudhaanjo', 'qudhaanjo', 'qudhaanjada'),
      item(C, 'gorgor', 'gorgor', 'gorgor', 'gorgorka'),
    ],
  ],
});
