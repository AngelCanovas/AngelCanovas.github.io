import { describe, expect, it } from 'vitest';

import { getContentLastModified } from './content-date';

describe('getContentLastModified', () => {
  it('returns an ISO calendar date', () => {
    expect(getContentLastModified(new Date('2026-12-14T00:00:00Z'))).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
