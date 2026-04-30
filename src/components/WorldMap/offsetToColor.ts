import { MapColor } from '../../constants/colors';

export function offsetToColor(
  countryOffset: number,
  selectedOffset: number,
): string {
  const diff = Math.abs(countryOffset - selectedOffset);
  if (diff === 0)  return MapColor.Selected;
  if (diff <= 1)   return MapColor.Adjacent;
  return MapColor.Far;
}
