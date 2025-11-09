import { useEffect, useRef } from 'react';
import type { CanvasListener } from './CanvasListener';


interface DocumentCanvasProps {
  drawer: (ctx: CanvasRenderingContext2D) => void;
  version: number;
  width?: number;
  height?: number;
  listener: CanvasListener | null;
}

export function DocumentCanvas({ 
  drawer, listener, version,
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

    ctx.clearRect(0, 0, width, height);
    drawer(ctx);
  }, [version, drawer, width, height]);

  // Handle mouse move events
  function handleMouseMove(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!listener) return;

    const rect = canvas.getBoundingClientRect();
    
    // Calculate coordinates relative to canvas (logical coordinates)
    // Since the context is scaled by DPI, we use the CSS size for coordinate conversion
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    listener.onMouseMove(x, y);
  }

  // Handle mouse click events
  function handleClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!listener) return;

    const rect = canvas.getBoundingClientRect();
    
    // Calculate coordinates relative to canvas (logical coordinates)
    // Since the context is scaled by DPI, we use the CSS size for coordinate conversion
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    listener.onClick(x, y);
  }

  // Handle mouse leave events
  function handleMouseLeave() {
    if (!listener) return;
    listener.onMouseLeave();
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      onMouseLeave={handleMouseLeave}
      style={{
        border: '1px solid #ccc',
        display: 'block',
      }}
    />
  );
}

