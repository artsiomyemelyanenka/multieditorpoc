import { useEffect, useRef } from 'react';


interface DocumentCanvasProps {
  drawer: (ctx: CanvasRenderingContext2D) => void;
  version: number;
  width?: number;
  height?: number;
}

export function DocumentCanvas({ 
  drawer, version,
  width = 800, 
  height = 600 
}: DocumentCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  

  // Initialize canvas and context once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctxRef.current = ctx;

    // Handle DPI scaling for high-resolution displays
    const dpr = window.devicePixelRatio || 1;
    const displayWidth = width;
    const displayHeight = height;

    // Set actual size in memory (scaled for DPI)
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;

    // Scale the context to account for DPI
    ctx.scale(dpr, dpr);

    // Set CSS size (in display pixels)
    canvas.style.width = `${displayWidth}px`;
    canvas.style.height = `${displayHeight}px`;
  }, [width, height]);

  // Draw document whenever it changes
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, width, height);
    drawer(ctx);
    // if (! canvasControllerRef.current) {
    //   canvasControllerRef.current = new CanvasController();
    //   canvasControllerRef.current.setDocument(document);
    // }
    // canvasControllerRef.current.draw(ctx);
  }, [version, drawer, width, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        border: '1px solid #ccc',
        display: 'block',
      }}
    />
  );
}

