import { pad } from '../utils/pad';

describe('pad', () => {
  it('pads single-digit numbers with a leading zero', () => {
    expect(pad(0)).toBe('00');
    expect(pad(5)).toBe('05');
    expect(pad(9)).toBe('09');
  });

  it('leaves two-digit numbers unchanged', () => {
    expect(pad(10)).toBe('10');
    expect(pad(23)).toBe('23');
    expect(pad(59)).toBe('59');
  });
});
