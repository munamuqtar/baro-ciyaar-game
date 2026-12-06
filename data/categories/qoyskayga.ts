import { engineCategory, item } from './types';

// Qoyskayga (my family). Word list corrected by the owner (2026-12-06).
const C = 'qoyskayga';

export const qoyskayga = engineCategory({
  id: C,
  title: 'Qoyskayga',
  color: 'berry',
  ages: ['3-5'],
  art: { picture: 'hooyo' },
  quizTarget: 'picture',
  intro: { text: 'Qoyskayga', audio: `categories/${C}/title` },
  levels: [
    [
      item(C, 'hooyo', 'hooyo', 'hooyo', 'hooyada'),
      item(C, 'aabbe', 'aabbe', 'aabbe', 'aabbaha'),
      item(C, 'walaalkay', 'walaalkay', 'wiil', 'walaalka'),
      item(C, 'walaashay', 'walaashay', 'gabar', 'walaasha'),
      item(C, 'ayeeyo', 'ayeeyo', 'ayeeyo', 'ayeeyada'),
      item(C, 'awoowe', 'awoowe', 'oday', 'awoowaha'),
      item(C, 'ilmo', 'ilmo', 'ilmo', 'ilmaha'),
    ],
  ],
});
