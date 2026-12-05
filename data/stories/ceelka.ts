import { geelo, pic, type Story } from './types';

export const ceelka: Story = {
  id: 'ceelka',
  title: 'Geelo iyo ceelka',
  english: 'Geelo and the well',
  lesson: 'Sharing',
  pages: [
    {
      picture: { background: 'hot', actors: [geelo(0.36, 0.97, 0.46)] },
      sentences: ['Waxay ahayd maalin kulul.', 'Qorraxdu aad ayay u kululayd.'],
      english: 'It was a hot day. The sun was very hot.',
    },
    {
      picture: { background: 'hot', actors: [pic('ceel', 0.78, 0.82, 0.3), geelo(0.28, 0.97, 0.42)] },
      sentences: ['Geelo wuu harraadsanaa.', 'Wuxuu u socday ceelka.'],
      english: 'Geelo was thirsty. He walked to the well.',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('ceel', 0.5, 0.8, 0.3), pic('shimbir', 0.5, 0.44, 0.12), geelo(0.17, 0.97, 0.38), pic('ri', 0.8, 0.96, 0.24, true)],
      },
      sentences: ['Ceelka agtiisa, Geelo wuxuu ku arkay Ri yar iyo Shimbir.', 'Iyaguna way harraadsanaayeen.'],
      english: 'Next to the well, Geelo saw Little Goat and Bird. They were thirsty too.',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('ceel', 0.5, 0.8, 0.32), pic('biyo', 0.66, 0.5, 0.08), geelo(0.17, 0.97, 0.36), pic('ri', 0.8, 0.96, 0.24, true)],
      },
      sentences: ['Biyaha ceelka way yaraayeen.', 'Ri yar ayaa yiri: "Miyaan biyo helayaa?"'],
      english: 'There was only a little water in the well. Little Goat said: "Will I get water?"',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('shimbir', 0.14, 0.5, 0.12), geelo(0.46, 0.97, 0.5, 'thinking'), pic('ri', 0.84, 0.96, 0.2, true)],
      },
      sentences: ['Geelo wuu fekeray.', 'Wuxuu yiri: "Aynu biyaha wadaagno!"'],
      english: 'Geelo thought. He said: "Let\'s share the water!"',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('biyo', 0.6, 0.62, 0.1), geelo(0.3, 0.97, 0.44, 'happy'), pic('shimbir', 0.88, 0.86, 0.13, true), pic('ri', 0.72, 0.97, 0.22, true)],
      },
      sentences: ['Geelo wuxuu biyo siiyay Ri yar iyo Shimbir.', 'Kadibna isaguna wuu cabbay.'],
      english: 'Geelo gave water to Little Goat and Bird. Then he drank too.',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('ceel', 0.5, 0.74, 0.26), geelo(0.2, 0.97, 0.38, 'happy'), pic('ri', 0.62, 0.97, 0.2, true), pic('shimbir', 0.84, 0.95, 0.13, true)],
      },
      sentences: ['Dhammaantood way cabbeen.', 'Ri yar iyo Shimbir waxay yiraahdeen: "Mahadsanid, Geelo!"'],
      english: 'They all drank. Little Goat and Bird said: "Thank you, Geelo!"',
    },
    {
      picture: {
        background: 'day',
        actors: [pic('ri', 0.14, 0.97, 0.2), pic('shimbir', 0.84, 0.9, 0.14, true), geelo(0.47, 0.97, 0.46, 'cheer')],
      },
      sentences: ['Geelo wuu dhoola caddeeyay.', 'Wax wadaagistu waa wanaag!'],
      english: 'Geelo smiled. Sharing is good!',
    },
  ],
  questions: [
    {
      text: 'Geelo xaggee buu u socday?',
      english: 'Where was Geelo going?',
      options: [
        { picture: 'ceel', label: 'ceel' },
        { picture: 'dugsi', label: 'dugsi' },
        { picture: 'geed', label: 'geed' },
      ],
      answer: 0,
    },
    {
      text: 'Yaa joogay ceelka agtiisa?',
      english: 'Who was next to the well?',
      options: [
        { picture: 'libaax', label: 'libaax' },
        { picture: 'shimbir', label: 'shimbir' },
        { picture: 'faras', label: 'faras' },
      ],
      answer: 1,
    },
    {
      text: 'Yaa biyaha wadaagay?',
      english: 'Who shared the water?',
      options: [
        { picture: 'bisad', label: 'bisad' },
        { picture: 'eey', label: 'eey' },
        { picture: 'geelo', label: 'Geelo' },
      ],
      answer: 2,
    },
  ],
};
