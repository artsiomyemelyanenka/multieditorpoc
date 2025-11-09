import type { EditingDocument } from "../model/EditingDocument";
import type { CanvasListener } from "./CanvasListener";
import type { IShapeController } from "./shapes/IShapeController";
import { RectangleController } from "./shapes/RectangleController";

export class CanvasController implements CanvasListener {
    doc: EditingDocument | null = null;
    shapeControllers: IShapeController[] = [];
    version: number;

    constructor() {
        this.version = 0;
    }
    
    onClick(_x: number, _y: number): void {
        console.log(`clicked at ${_x}, ${_y}`);
    }

    public setDocument(doc: EditingDocument): void {
        this.doc = doc;
        this.shapeControllers = doc.components.map((component) => {
            return new RectangleController(component);
        });
        this.version++;
    }

    public draw(ctx: CanvasRenderingContext2D): void {
        this.shapeControllers.forEach((shapeController) => {
            shapeController.draw(ctx);
        });
    }

    public getVersion(): number {
        return this.version;
    }
}