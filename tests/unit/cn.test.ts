import { describe, expect, it } from 'vitest';
import { cn } from '@utils/cn';

describe('cn utility', () => {
  it('merges conditional classes and resolves Tailwind conflicts', () => {
    const active = true;
    const disabled = false;
    expect(cn('px-2 py-1', active && 'px-4', disabled && 'opacity-50')).toBe('py-1 px-4');
  });
});
