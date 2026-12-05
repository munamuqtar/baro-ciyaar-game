import { ceelka } from './ceelka';
import { dugsi } from './dugsi';
import type { Story } from './types';
import { waxarka } from './waxarka';

// All stories, in the order they appear. To add a story: make a new file
// like ceelka.ts and add it to this list.
export const stories: Story[] = [ceelka, waxarka, dugsi];

export function findStory(id: string | undefined): Story | undefined {
  return stories.find((s) => s.id === id);
}
