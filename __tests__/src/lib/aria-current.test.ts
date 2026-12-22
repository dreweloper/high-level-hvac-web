import { expect, test } from 'vitest';

import { ariaCurrent } from '@/lib/aria-current';

test('marks the link to the current page', () => {
  expect(ariaCurrent('/services/', '/services/')).toBe('page');
});

test('marks the parent section of the current page', () => {
  expect(ariaCurrent('/services/repair/', '/services/')).toBe('true');
});

test('does not mark other links', () => {
  expect(ariaCurrent('/about/', '/services/')).toBeUndefined();
  expect(ariaCurrent('/services-old/', '/services/')).toBeUndefined();
});
