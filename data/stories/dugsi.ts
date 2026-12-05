import { board, geelo, letter, pic, type Story } from './types';

// Geelo's mother is the big camel; Ri yar (Little Goat) and Bisad (Cat) are girls;
// Macallin Faras (Teacher Horse) is the teacher.
export const dugsi: Story = {
  id: 'dugsi',
  title: 'Geelo iyo dugsiga',
  english: 'Geelo and the school',
  lesson: 'Learning is fun',
  pages: [
    {
      picture: { background: 'day', actors: [pic('dugsi', 0.66, 0.78, 0.4), geelo(0.24, 0.97, 0.4, 'wave')] },
      sentences: ['Maanta Geelo wuxuu aadayaa dugsiga markii ugu horreysay.'],
      english: 'Today Geelo is going to school for the first time.',
    },
    {
      picture: { background: 'day', actors: [pic('geel', 0.72, 0.95, 0.44, true), geelo(0.3, 0.97, 0.32)] },
      sentences: ['Geelo wuu yara xishoonayay.', 'Hooyo ayaa tiri: "Waad ku faraxsanaan doontaa!"'],
      english: 'Geelo was a little shy. Mother said: "You will be happy there!"',
    },
    {
      picture: {
        background: 'classroom',
        actors: [geelo(0.22, 0.97, 0.38, 'wave'), pic('bisad', 0.58, 0.95, 0.22), pic('ri', 0.83, 0.95, 0.22, true)],
      },
      sentences: ['Dugsiga, Geelo wuxuu la kulmay saaxiibbo cusub: Bisad iyo Ri yar.'],
      english: 'At school, Geelo met new friends: Cat and Little Goat.',
    },
    {
      picture: { background: 'classroom', actors: [board('G', 0.64, 0.62, 0.42), pic('faras', 0.22, 0.97, 0.34)] },
      sentences: ['Macallin Faras wuxuu qoray xarafka "G".', 'Wuxuu yiri: "G waa geel!"'],
      english: 'Teacher Horse wrote the letter "G". He said: "G is for camel!"',
    },
    {
      picture: { background: 'classroom', actors: [letter('G', 0.82, 0.48, 0.2), geelo(0.4, 0.97, 0.48, 'cheer')] },
      sentences: ['Geelo aad ayuu u faraxsanaa.', '"Magacayguna wuxuu ku bilaabmaa G!" ayuu yiri.'],
      english: 'Geelo was very happy. "My name starts with G too!" he said.',
    },
    {
      picture: {
        background: 'classroom',
        actors: [letter('B', 0.26, 0.4, 0.16), letter('R', 0.72, 0.4, 0.16), pic('bisad', 0.26, 0.95, 0.24), pic('ri', 0.72, 0.95, 0.24, true)],
      },
      sentences: ['Bisad waxay baratay xarafka "B".', 'Ri yar waxay baratay xarafka "R".'],
      english: 'Cat learned the letter "B". Little Goat learned the letter "R".',
    },
    {
      picture: {
        background: 'classroom',
        actors: [
          letter('B', 0.2, 0.34, 0.11),
          letter('T', 0.4, 0.26, 0.11),
          letter('J', 0.6, 0.26, 0.11),
          letter('X', 0.8, 0.34, 0.11),
          pic('bisad', 0.15, 0.95, 0.2),
          pic('ri', 0.86, 0.95, 0.2, true),
          geelo(0.5, 0.97, 0.4, 'happy'),
        ],
      },
      sentences: ['Dhammaantood way heeseen: "B, T, J, X!"', 'Waxbarashadu waa xiiso!'],
      english: 'They all sang: "B, T, J, X!" Learning is fun!',
    },
    {
      picture: { background: 'evening', actors: [pic('aqal', 0.76, 0.76, 0.36), pic('geel', 0.46, 0.95, 0.38, true), geelo(0.18, 0.97, 0.3, 'happy')] },
      sentences: ['Galabtii Geelo wuxuu hooyadiis u sheegay:', '"Berri mar kale ayaan dugsiga aadi doonaa!"'],
      english: 'In the afternoon Geelo told his mother: "Tomorrow I will go to school again!"',
    },
  ],
  questions: [
    {
      text: 'Geelo xaggee buu aaday?',
      english: 'Where did Geelo go?',
      options: [
        { picture: 'aqal', label: 'aqal' },
        { picture: 'dugsi', label: 'dugsi' },
        { picture: 'ceel', label: 'ceel' },
      ],
      answer: 1,
    },
    {
      text: 'Yaa ahaa macallinka?',
      english: 'Who was the teacher?',
      options: [
        { picture: 'libaax', label: 'libaax' },
        { picture: 'eey', label: 'eey' },
        { picture: 'faras', label: 'faras' },
      ],
      answer: 2,
    },
    {
      text: 'Magaca Geelo wuxuu ku bilaabmaa xarafkee?',
      english: 'Which letter does Geelo’s name start with?',
      options: [{ letter: 'B' }, { letter: 'G' }, { letter: 'R' }],
      answer: 1,
    },
  ],
};
