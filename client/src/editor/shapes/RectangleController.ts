import type { Rectangle } from "../../model/Rectangle";
import type { IShapeController } from "./IShapeController";

export class RectangleController implements IShapeController {
    rectangle: Rectangle | null = null;

    constructor(rectangle: Rectangle) {
        this.rectangle = rectangle;
    }
    onClick(x: number, y: number): void {
        
    }
    onMouseUp(x: number, y: number): void {
        
    }
    onMouseDown(x: number, y: number): void {
        
    }

    public draw(ctx: CanvasRenderingContext2D): void {
        if (!this.rectangle) return;
        ctx.fillStyle = '#646cff';
        ctx.fillRect(this.rectangle.x, this.rectangle.y, this.rectangle.width, this.rectangle.height);
    }
}