import { item, type EngineCategory } from './types';

// Qoyskayga (my family). DRAFT word list — waiting for corrections.
const C = 'qoyskayga';

export const qoyskayga: EngineCategory = {
  kind: 'engine',
  id: C,
  title: 'Qoyskayga',
  color: 'berry',
  ages: ['3-5'],
  art: { picture: 'hooyo' },
  quizTarget: 'picture',
  intro: { text: 'Qoyskayga', audio: `categories/${C}/title` },
  items: [
    item(C, 'hooyo', 'hooyo', 'hooyo', 'hooyo'),
    item(C, 'aabbe', 'aabbe', 'aabbe', 'aabbe'),
    item(C, 'walaal-wiil', 'walaal', 'wiil', 'walaalka', { sublabel: '(wiil)' }),
    item(C, 'walaal-gabar', 'walaal', 'gabar', 'walaasha', { sublabel: '(gabar)' }),
    item(C, 'ayeeyo', 'ayeeyo', 'ayeeyo', 'ayeeyo'),
    item(C, 'awoowe', 'awoowe', 'oday', 'awoowe'),
    item(C, 'ilmo', 'ilmo', 'ilmo', 'ilmaha'),
  ],
};
