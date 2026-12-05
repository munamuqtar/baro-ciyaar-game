import { geelo, pic, type Story } from './types';

// Hooyo Ri (Mother Goat) is the big goat; waxarka yar (the little kid) is the small one.
export const waxarka: Story = {
  id: 'waxarka',
  title: 'Geelo iyo waxarka lumay',
  english: 'Geelo and the lost little goat',
  lesson: 'Helping others',
  pages: [
    {
      picture: { background: 'day', actors: [pic('geed', 0.85, 0.7, 0.3), geelo(0.45, 0.97, 0.48, 'wave'), pic('ubax', 0.12, 0.98, 0.15)] },
      sentences: ['Subax qurux badan ayay ahayd.', 'Geelo wuu ciyaarayay.'],
      english: 'It was a beautiful morning. Geelo was playing.',
    },
    {
      picture: { background: 'day', actors: [geelo(0.28, 0.97, 0.42), pic('ri', 0.74, 0.96, 0.3, true)] },
      sentences: ['Hooyo Ri ayaa timid.', 'Way murugaysnayd.'],
      english: 'Mother Goat came. She was sad.',
    },
    {
      picture: { background: 'day', actors: [geelo(0.24, 0.97, 0.4, 'thinking'), pic('ri', 0.66, 0.96, 0.34, true)] },
      sentences: ['Waxay tiri: "Waxarkayga yar ayaa lumay!"'],
      english: 'She said: "My little kid has got lost!"',
    },
    {
      picture: { background: 'day', actors: [geelo(0.34, 0.97, 0.46, 'encourage'), pic('ri', 0.78, 0.96, 0.3, true)] },
      sentences: ['Geelo wuxuu yiri: "Ha welwelin!', 'Waan ku caawinayaa."'],
      english: 'Geelo said: "Don\'t worry! I will help you."',
    },
    {
      picture: { background: 'day', actors: [pic('geed', 0.64, 0.82, 0.44), geelo(0.22, 0.97, 0.4, 'thinking')] },
      sentences: ['Geelo wuxuu eegay geedka gadaashiisa.', 'Waxarka yar halkaas ma joogin.'],
      english: 'Geelo looked behind the tree. The little kid was not there.',
    },
    {
      picture: { background: 'day', actors: [pic('ceel', 0.66, 0.82, 0.32), geelo(0.22, 0.97, 0.4, 'thinking')] },
      sentences: ['Geelo wuxuu eegay ceelka agtiisa.', 'Halkaasna ma joogin.'],
      english: 'Geelo looked next to the well. He was not there either.',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('ri', 0.72, 0.9, 0.17, true), pic('ubax', 0.62, 0.98, 0.18), pic('ubax', 0.82, 0.98, 0.18), geelo(0.24, 0.97, 0.4, 'happy')],
      },
      sentences: ['Kadib Geelo wuxuu maqlay cod yar: "Baa! Baa!"', 'Waxarka yar wuxuu ku dhex jiray ubaxyada.'],
      english: 'Then Geelo heard a small voice: "Baa! Baa!" The little kid was among the flowers.',
    },
    {
      picture: {
        background: 'day',
        actors: [geelo(0.25, 0.97, 0.4, 'cheer'), pic('ri', 0.64, 0.96, 0.3, true), pic('ri', 0.87, 0.97, 0.16, true)],
      },
      sentences: ['Hooyo Ri aad ayay u faraxday: "Mahadsanid, Geelo!"', 'Caawintu waa wanaag!'],
      english: 'Mother Goat was very happy: "Thank you, Geelo!" Helping is good!',
    },
  ],
  questions: [
    {
      text: 'Yaa caawiyay Hooyo Ri?',
      english: 'Who helped Mother Goat?',
      options: [
        { picture: 'geelo', label: 'Geelo' },
        { picture: 'bisad', label: 'bisad' },
        { picture: 'eey', label: 'eey' },
      ],
      answer: 0,
    },
    {
      text: 'Xaggee laga helay waxarka yar?',
      english: 'Where was the little kid found?',
      options: [
        { picture: 'ceel', label: 'ceel' },
        { picture: 'geed', label: 'geed' },
        { picture: 'ubax', label: 'ubax' },
      ],
      answer: 2,
    },
  ],
};
