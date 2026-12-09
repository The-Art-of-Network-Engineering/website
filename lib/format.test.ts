import { describe, expect, it } from 'vitest';
import { formatDate } from './format';

describe('formatDate', () => {
  it('renders a bare date-only string as that same calendar date, not a day earlier', () => {
    expect(formatDate('2026-12-09')).toBe('Dec 9, 2026');
  });

  it('still converts a full ISO timestamp to America/New_York', () => {
    // 2026-08-05T10:00:00Z is 06:00 EDT
    expect(formatDate('2026-08-05T10:00:00.000Z')).toBe('Aug 5, 2026');
    // 2026-01-15T04:00:00Z is 23:00 EST on Jan 14
    expect(formatDate('2026-01-15T04:00:00.000Z')).toBe('Jan 14, 2026');
  });
});
