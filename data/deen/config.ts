import type { IllustrationName } from '../types';
import type { Curriculum } from './model';

// Set by the admin (later: from the backend).
export const CURRICULA: Curriculum[] = [{ id: 'shafii-somalia', name: "Shafi'i — sida Soomaaliya loogu barto", madhhab: 'shafii' }];
export const DEFAULT_CURRICULUM = 'shafii-somalia';

// Reviewers as stored IN THE APP: a role only. The full name is kept privately in
// docs/private/reviewers.md (git-ignored, never bundled). `publicName` may be set
// only after the reviewer agrees in writing (nameConsent: true).
export type Reviewer = { id: string; role: string; publicName: string | null; nameConsent: boolean };

export const REVIEWERS: Reviewer[] = [{ id: 'sheikh-1', role: 'Sheikh, dib-u-eegaha', publicName: null, nameConsent: false }];

export function reviewerLabel(id: string | null): string {
  const r = REVIEWERS.find((x) => x.id === id);
  if (!r) return '—';
  return r.nameConsent && r.publicName ? r.publicName : r.role;
}

// Drawings allowed in Diinteyda (filled in Phase B as they are drawn and checked).
// Only a child, places, nature and objects — never prophets, companions or angels.
export const ALLOWED_DEEN_ILLUSTRATIONS: IllustrationName[] = [];
