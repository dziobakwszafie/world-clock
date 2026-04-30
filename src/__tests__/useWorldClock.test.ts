import { renderHook, act } from '@testing-library/react';
import { useWorldClock } from '../hooks/useWorldClock';

describe('useWorldClock', () => {
  it('returns mainInfo, prevInfo, nextInfo, selectedOffset, changeOffset', () => {
    const { result } = renderHook(() => useWorldClock());
    expect(result.current).toHaveProperty('mainInfo');
    expect(result.current).toHaveProperty('prevInfo');
    expect(result.current).toHaveProperty('nextInfo');
    expect(result.current).toHaveProperty('selectedOffset');
    expect(result.current).toHaveProperty('changeOffset');
  });

  it('mainInfo has date field', () => {
    const { result } = renderHook(() => useWorldClock());
    expect(result.current.mainInfo.date).toBeTruthy();
    expect(typeof result.current.mainInfo.date).toBe('string');
  });

  it('prevInfo and nextInfo are offset by ±1 from mainInfo', () => {
    const { result } = renderHook(() => useWorldClock());
    expect(result.current.prevInfo.offset).toBe(result.current.mainInfo.offset - 1);
    expect(result.current.nextInfo.offset).toBe(result.current.mainInfo.offset + 1);
  });

  it('changeOffset clamps to [-12, 14]', () => {
    const { result } = renderHook(() => useWorldClock());

    act(() => result.current.changeOffset(20));
    expect(result.current.selectedOffset).toBe(14);

    act(() => result.current.changeOffset(-20));
    expect(result.current.selectedOffset).toBe(-12);
  });

  it('changeOffset supports fractional offsets (rounds to 0.25)', () => {
    const { result } = renderHook(() => useWorldClock());

    act(() => result.current.changeOffset(5.5));
    expect(result.current.selectedOffset).toBe(5.5);

    act(() => result.current.changeOffset(5.3));
    expect(result.current.selectedOffset).toBe(5.25);

    act(() => result.current.changeOffset(5.6));
    expect(result.current.selectedOffset).toBe(5.5);
  });
});
