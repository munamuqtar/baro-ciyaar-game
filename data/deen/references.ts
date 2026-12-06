import { draft, type Reference } from './model';

// The approved book(s). Not chosen yet — to be decided with the sheikh.
export const REFERENCES: Reference[] = [
  { id: 'kitaab-1', kind: 'book', title: null, author: null, edition: null, volume: null, review: draft() },
];
