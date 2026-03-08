import { describe, expect, it } from 'vitest';
import { average, round, standardDeviation } from '../src/utils/math';

describe('math utils', () => {
  it('calculates average', () => {
    expect(average([10, 20, 30])).toBe(20);
  });

  it('rounds values', () => {
    expect(round(12.3456, 2)).toBe(12.35);
  });

  it('calculates standard deviation', () => {
    expect(round(standardDeviation([10, 10, 10]), 2)).toBe(0);
  });
});
