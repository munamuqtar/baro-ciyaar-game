import { engineCategory, item } from './types';

// Jirkayga (my body). Word list approved by the owner (2026-12-06).
const C = 'jirkayga';

export const jirkayga = engineCategory({
  id: C,
  title: 'Jirkayga',
  color: 'pink',
  ages: ['3-5'],
  art: { picture: 'gacan' },
  quizTarget: 'picture',
  intro: { text: 'Jirkayga', audio: `categories/${C}/title` },
  levels: [
    [
      item(C, 'madax', 'madax', 'madax', 'madaxa'),
      item(C, 'indho', 'indho', 'indho', 'indhaha'),
      item(C, 'dheg', 'dheg', 'dheg', 'dhegta'),
      item(C, 'san', 'san', 'san', 'sanka'),
      item(C, 'af', 'af', 'af', 'afka'),
      item(C, 'gacan', 'gacan', 'gacan', 'gacanta'),
      item(C, 'cag', 'cag', 'cag', 'cagta'),
      item(C, 'ilig', 'ilig', 'ilig', 'iligga'),
      item(C, 'timo', 'timo', 'timo', 'timaha'),
      item(C, 'calool', 'calool', 'calool', 'caloosha'),
    ],
  ],
});
