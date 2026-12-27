import React, { useEffect, useRef } from 'react';
import type { DiagramId } from '../types/book';
import { renderDiagramToCanvas } from '../utils/diagrams';

interface DiagramCanvasProps {
  id: DiagramId;
  className?: string;
}

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({ id, className = '' }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    renderDiagramToCanvas(canvas, id);
  }, [id]);

  return (
    <canvas
      ref={ref}
      className={`block h-auto w-full rounded-sm border border-[#DDD6C7] bg-[#FAF7F0] ${className}`}
      aria-label={`Diagram edukasi ${id}`}
    />
  );
};
