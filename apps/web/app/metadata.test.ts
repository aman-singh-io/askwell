import { describe, expect, it } from 'vitest';
import { APP_NAME } from '@askwell/shared';
import { metadata } from './metadata';

describe('metadata', () => {
  it('uses APP_NAME as the title', () => {
    expect(metadata.title).toBe(APP_NAME);
  });
});
