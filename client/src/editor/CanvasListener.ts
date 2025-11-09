
export interface CanvasListener {
    onClick(x: number, y: number): void;
    onMouseMove(x: number, y: number): void;
    onMouseLeave(): void;
}