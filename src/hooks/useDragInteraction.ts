import { useRef, useEffect, type RefObject } from 'react';

interface DragConfig {
  svgRef: RefObject<SVGSVGElement | null>;
  dim: number;
  cx: number;
  cy: number;
  r: number;
  currentOffset: number;
  onHourDrag: (newOffset: number) => void;
  enabled: boolean;
}

function getPointerCoords(e: MouseEvent | TouchEvent) {
  if (e instanceof MouseEvent) return { x: e.clientX, y: e.clientY };
  return { x: e.touches[0].clientX, y: e.touches[0].clientY };
}

export function useDragInteraction({ svgRef, dim, cx, cy, r, currentOffset, onHourDrag, enabled }: DragConfig) {
  const dragging = useRef(false);
  const prevHour = useRef<number | null>(null);
  const halfExtra = useRef(0);
  const currentOffsetRef = useRef(currentOffset);
  currentOffsetRef.current = currentOffset;

  useEffect(() => {
    if (!enabled) return;
    const svg = svgRef.current;
    if (!svg) return;

    const getHourFromPointer = (clientX: number, clientY: number): number => {
      const rect = svg.getBoundingClientRect();
      const sx = dim / rect.width;
      const sy = dim / rect.height;
      const dx = (clientX - rect.left) * sx - cx;
      const dy = (clientY - rect.top) * sy - cy;
      let angle = Math.atan2(dy, dx) + Math.PI / 2;
      if (angle < 0) angle += Math.PI * 2;
      return Math.round((angle / (Math.PI * 2)) * 12) % 12;
    };

    const onStart = (e: MouseEvent | TouchEvent) => {
      const rect = svg.getBoundingClientRect();
      const sx = dim / rect.width;
      const sy = dim / rect.height;
      const { x, y } = getPointerCoords(e);
      const dx = (x - rect.left) * sx - cx;
      const dy = (y - rect.top) * sy - cy;
      if (Math.sqrt(dx * dx + dy * dy) < r * 0.8) {
        dragging.current = true;
        prevHour.current = null;

        const now = new Date();
        const utcHour = now.getUTCHours();
        let displayed = (utcHour + currentOffsetRef.current) % 24;
        if (displayed < 0) displayed += 24;
        halfExtra.current = displayed >= 12 ? 12 : 0;

        e.preventDefault();
      }
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      e.preventDefault();
      const { x, y } = getPointerCoords(e);
      const hour12 = getHourFromPointer(x, y);

      if (prevHour.current !== null) {
        if (prevHour.current >= 10 && hour12 <= 1) {
          halfExtra.current += 12;
        } else if (prevHour.current <= 1 && hour12 >= 10) {
          halfExtra.current -= 12;
        }
      }
      prevHour.current = hour12;

      const now = new Date();
      const utcHour = now.getUTCHours();
      let offset = (hour12 + halfExtra.current) - utcHour;

      while (offset < -12) offset += 24;
      while (offset > 14) offset -= 24;
      offset = Math.max(-12, Math.min(14, offset));

      onHourDrag(offset);
    };

    const onEnd = () => {
      dragging.current = false;
      prevHour.current = null;
    };

    svg.addEventListener('mousedown', onStart);
    svg.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);

    return () => {
      svg.removeEventListener('mousedown', onStart);
      svg.removeEventListener('touchstart', onStart);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchend', onEnd);
    };
  }, [enabled, onHourDrag, cx, cy, r, dim, svgRef]);
}
