export interface IShapeController {
    draw(ctx: CanvasRenderingContext2D): void;
    onClick(x: number, y: number): void;
    onMouseUp(x: number, y: number): void;
    onMouseDown(x: number, y: number): void;
}