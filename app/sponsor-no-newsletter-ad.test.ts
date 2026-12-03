// Andy, 2026-12-03: the newsletter is not an ad product. The sponsor page must not offer it.
// Spec: docs/specs/2026-12-03-drop-newsletter-ad-product-design.md (aone-platform repo).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('sponsor page', () => {
  const src = readFileSync(new URL('./sponsor/page.tsx', import.meta.url), 'utf8');

  it('does not offer a newsletter ad', () => {
    expect(src).not.toMatch(/Newsletter Ad/i);
    expect(src).not.toMatch(/The Shortest Path/i);
  });
});
