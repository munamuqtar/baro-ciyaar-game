import type { Reference, Review } from './model';

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: '2026-12-06', note: 'Filled from the sources; not yet checked.' }],
});

// The curriculum is Shafi'i (as taught in Somalia): Safinat an-Naja and Matn Abi
// Shuja' are the fiqh sources; Hisn al-Muslim gives the vocalized adhkar;
// Al-Albani is a SECONDARY reference only (his differing positions are kept in
// the sheikh's notes, never in the children's text).
export const REFERENCES: Reference[] = [
  {
    id: 'safina',
    kind: 'book',
    title: 'متن سفينة النجاة — Matn Safinat an-Naja',
    author: 'سالم بن عبد الله بن سمير الحضرمي — Salim ibn Sumayr al-Hadrami',
    edition:
      'Digital text: usul.ai, source OpenITI (1271SalimHadrami.MatnSafinatNaja), version taiBJemAqn. No printed page numbers: "page" = page of the digital file.',
    volume: null,
    review: inReview([
      'Main Shafi\'i source. The digital text has no harakat and no publisher details — please compare with a printed copy (usul.ai also has a PDF of Dar al-Minhaj, Jeddah, 1st ed. 1430).',
      'The digital file contains ANOTHER treatise after file page 10 (it starts again with "أول ما يجب على كل مسلم…" and says the pillars are 19). That part is NOT used.',
    ]),
  },
  {
    id: 'abishuja',
    kind: 'book',
    title: 'متن أبي شجاع (الغاية والتقريب) — Matn Abi Shuja\'',
    author: 'القاضي أبو شجاع أحمد بن الحسين الأصفهاني — al-Qadi Abu Shuja\' al-Asfahani',
    edition: 'عالم الكتب — digital text: usul.ai, source "turath", version kXe8YCV2ss. Page numbers as in this edition.',
    volume: null,
    review: inReview(['Shafi\'i source where Safinat does not cover a point. The digital text has no harakat.', 'Edition year not given in the digital metadata.']),
  },
  {
    id: 'fathqarib',
    kind: 'book',
    title: 'فتح القريب المجيب في شرح ألفاظ التقريب — Fath al-Qarib (commentary on Matn Abi Shuja\')',
    author: 'محمد بن قاسم الغزي — Ibn Qasim al-Ghazzi',
    edition: 'الجفان والجابي للطباعة والنشر ودار ابن حزم، بيروت، الطبعة الأولى ١٤٢٥ — digital text: usul.ai, source "turath", version Q0LB8GZ5Ga. Page numbers as in this edition.',
    volume: null,
    review: inReview([
      'Shafi\'i commentary, used where Safinat and Matn Abi Shuja\' do not settle a point.',
      'Mostly without harakat; the quoted formulas are vocalized but some word endings are missing — please check.',
      'The qunut wording is in the EDITOR\'s footnote, not in the author\'s text.',
    ]),
  },
  {
    id: 'hisn',
    kind: 'book',
    title: 'حصن المسلم من أذكار الكتاب والسنة — Hisn al-Muslim (Fortress of the Muslim)',
    author: 'سعيد بن علي بن وهف القحطاني — Sa\'id ibn Wahf al-Qahtani',
    edition:
      'مطبعة سفير، الرياض (Safir press, Riyadh) — "ترقيم الكتاب موافق للمطبوع" (page numbers match the print). Digital text: usul.ai, source "turath", version UL6fC6YePu.',
    volume: null,
    review: inReview(['Vocalized: the source of the harakat for the adhkar. Cited by chapter, entry number and page.', 'Edition year not given in the digital metadata.']),
  },
  {
    id: 'kitaab-1',
    kind: 'book',
    title: 'صفة صلاة النبي ﷺ من التكبير إلى التسليم كأنك تراها — The Prophet\'s Prayer Described (Sifatu Salaatin-Nabi)',
    author: 'محمد ناصر الدين الألباني — Muhammad Nasir-ud-Din al-Albani',
    edition:
      'مكتبة المعارف للنشر والتوزيع، الرياض (Maktabat al-Ma\'arif, Riyadh). Digital text: usul.ai, source "turath", version v-UT59iuzu. Page numbers are those of this Arabic edition.',
    volume: null,
    review: inReview([
      'SECONDARY reference (not the curriculum). Where he differs from the Shafi\'i position, his view is only in the sheikh\'s notes.',
      'Page numbers refer to the ARABIC original; the English translation has different page numbers.',
      'The digital text has NO harakat and some typing errors (e.g. p.133 "سبوح قدوح", p.185 "يفغر").',
    ]),
  },
  {
    id: 'quran',
    kind: 'quran',
    title: 'القرآن الكريم — the Qur\'an, Uthmani script (Hafs)',
    author: null,
    edition: 'Quran.com API v4, text_uthmani, retrieved 2026-12-06',
    volume: null,
    review: inReview(['Copied by script, verse by verse, with full harakat.']),
  },
];
