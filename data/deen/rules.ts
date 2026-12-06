// The Diinteyda content rules, as code. Used by the app (what may be shown) and
// by `npm run deen:check` (what may be approved / published).
import { ALLOWED_DEEN_ILLUSTRATIONS, CURRICULA, REVIEWERS } from './config';
import { DUAS } from './duas';
import { LESSONS } from './lessons';
import type { AudioAsset, Citation, DeenText, Illustration, Lesson, Recitation, Review, Status } from './model';
import { RECITATIONS } from './recitations';
import { REFERENCES } from './references';

// ---- What children may see ---------------------------------------------------

export const isPublished = (r: Review) => r.status === 'published';

/**
 * Items to show: release builds show ONLY published items. Development builds
 * (dev = true, i.e. __DEV__) also show drafts — the screen must mark them clearly.
 */
export function visibleItems<T extends { review: Review }>(items: T[], dev: boolean): T[] {
  return dev ? items : items.filter((i) => isPublished(i.review));
}

/** Should this item carry the "Waa la hubinayaa" (under review) mark? */
export const needsDraftMark = (r: Review) => !isPublished(r);

// ---- Checking content before approval -----------------------------------------

export type Problem = { where: string; message: string };

const SIGNED_OFF: Status[] = ['approved', 'published'];
const isSignedOff = (r: Review) => SIGNED_OFF.includes(r.status);

export function checkContent(
  lessons: Lesson[] = LESSONS,
  recitations: Recitation[] = RECITATIONS,
): Problem[] {
  const problems: Problem[] = [];
  const add = (where: string, message: string) => problems.push({ where, message });
  const referenceIds = new Set(REFERENCES.map((r) => r.id));
  const reviewerIds = new Set(REVIEWERS.map((r) => r.id));
  const recitationIds = new Set(recitations.map((r) => r.id));
  const seen = new Set<string>();

  const unique = (id: string) => {
    if (seen.has(id)) add(id, 'This id is used twice.');
    seen.add(id);
  };

  const review = (where: string, r: Review) => {
    if (!isSignedOff(r)) return;
    if (!r.reviewerId) add(where, `Status "${r.status}" needs a reviewer.`);
    else if (!reviewerIds.has(r.reviewerId)) add(where, `Unknown reviewer "${r.reviewerId}".`);
    if (!r.reviewedAt) add(where, `Status "${r.status}" needs a review date.`);
  };

  const citations = (where: string, list: Citation[], status: Status) => {
    if (!SIGNED_OFF.includes(status)) return;
    if (!list.length) add(where, 'Needs at least one source reference.');
    for (const c of list) {
      if (!c.referenceId || !referenceIds.has(c.referenceId)) add(where, 'A citation points to no known reference.');
      if (!c.page && !c.chapter) add(where, 'A citation needs a chapter or page.');
    }
  };

  const text = (t: DeenText) => {
    unique(t.id);
    review(t.id, t.review);
    if (!isSignedOff(t.review)) return;
    if (!t.somali) add(t.id, 'Somali text is empty.');
    if (t.needsArabic && !t.arabic) add(t.id, 'Arabic text is empty.');
    if (t.needsArabic && t.arabic && t.harakat !== 'full') add(t.id, 'Arabic text needs full harakat before approval.');
    if (t.needsArabic && !t.transliteration) add(t.id, 'Transliteration is empty.');
    citations(t.id, t.citations, t.review.status);
  };

  const audio = (a: AudioAsset) => {
    unique(a.id);
    review(a.id, a.review);
    if (a.kind === 'arabic' && a.madeBy === 'tts') add(a.id, 'Arabic audio must be recorded by a person, not text-to-speech.');
    if (!isSignedOff(a.review)) return;
    if (!a.file) add(a.id, 'No audio file.');
    if (!a.madeBy) add(a.id, 'Who made the recording (person / tts) is not set.');
    if (!a.speaker) add(a.id, 'Speaker / reciter is empty.');
    if (!a.source) add(a.id, 'Source is empty.');
    if (!a.licenceNote) add(a.id, 'Licence note is empty.');
    if (!a.permissionOnFile) add(a.id, 'No written permission on file.');
  };

  const picture = (p: Illustration) => {
    unique(p.id);
    review(p.id, p.review);
    if (!['child', 'place', 'nature', 'object'].includes(p.subject)) add(p.id, `Drawings may not show "${p.subject}".`);
    if (p.name && !ALLOWED_DEEN_ILLUSTRATIONS.includes(p.name)) add(p.id, `Drawing "${p.name}" is not on the allowed list.`);
    if (isSignedOff(p.review) && !p.name) add(p.id, 'No drawing chosen.');
  };

  // Recitations
  for (const r of recitations) {
    text(r);
    r.audio.forEach(audio);
    if (isSignedOff(r.review) && !r.slotConfirmed) add(r.id, 'The scholar has not confirmed this slot belongs in the curriculum.');
  }

  // Lessons
  for (const l of lessons) {
    unique(l.id);
    review(l.id, l.review);
    if (!CURRICULA.some((c) => c.id === l.curriculumId)) add(l.id, `Unknown curriculum "${l.curriculumId}".`);
    text(l.summary);
    citations(l.id, l.citations, l.review.status);
    for (const id of l.recitationIds ?? []) if (!recitationIds.has(id)) add(l.id, `Unknown recitation "${id}".`);
    for (const id of l.sequence ?? []) if (!lessons.some((x) => x.id === id)) add(l.id, `Unknown position "${id}" in the sequence.`);
    for (const p of l.prayers ?? []) {
      text(p.name);
      review(`${l.id}.${p.id}`, p.review);
      citations(`${l.id}.${p.id}`, p.citations, p.review.status);
      if (isSignedOff(p.review) && p.rakahs === null) add(`${l.id}.${p.id}`, 'Number of rak\'ahs is empty.');
    }
    for (const s of l.steps) {
      unique(s.id);
      review(s.id, s.review);
      text(s.explanation);
      picture(s.illustration);
      s.audio.forEach(audio);
      for (const id of s.recitationIds) if (!recitationIds.has(id)) add(s.id, `Unknown recitation "${id}".`);
      if (isSignedOff(s.review) && !s.title) add(s.id, 'Step title is empty.');
    }

    // A published lesson may only contain published parts.
    if (isPublished(l.review)) {
      const parts: { id: string; review: Review }[] = [
        l.summary,
        ...l.steps,
        ...l.steps.flatMap((s) => [s.explanation, s.illustration, ...s.audio]),
        ...(l.prayers ?? []),
        ...[...(l.recitationIds ?? []), ...l.steps.flatMap((s) => s.recitationIds)]
          .map((id) => recitations.find((r) => r.id === id))
          .filter((r): r is Recitation => !!r),
      ];
      for (const p of parts) if (!isPublished(p.review)) add(l.id, `Published lesson contains "${p.id}", which is not published.`);
      if (l.kind === 'wudu' && !l.steps.length) add(l.id, 'Published wudu lesson has no steps.');
      if (l.kind === 'rakah-structure' && !l.sequence?.length) add(l.id, 'Published lesson has no sequence of positions.');
    }
  }

  // Daily du'as
  for (const d of DUAS) {
    text(d);
    d.audio.forEach(audio);
  }

  // Reviewers: a name may only be shown with written consent.
  for (const r of REVIEWERS) {
    if (r.publicName && !r.nameConsent) add(`reviewer ${r.id}`, 'A public name is set without the reviewer\'s consent.');
  }

  return problems;
}
