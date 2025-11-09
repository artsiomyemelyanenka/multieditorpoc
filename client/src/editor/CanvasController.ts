import type { EditingDocument } from "../model/EditingDocument";
import type { Overlay } from "../model/Overlay";
import type { CanvasListener } from "./CanvasListener";
import type { ServerConnector } from "./ServerConnector";
import type { IShapeController } from "./shapes/IShapeController";
import { RectangleController } from "./shapes/RectangleController";

export class CanvasController implements CanvasListener {
    private doc: EditingDocument | null = null;
    private shapeControllers: IShapeController[] = [];
    private version: number;
    private serverConnector: ServerConnector;
    userName: string;
    overlays: Overlay[] = [];

    constructor(serverConnector: ServerConnector, userName: string) {
        this.serverConnector = serverConnector;
        this.userName = userName;
        this.version = 0;
    }

    onMouseLeave() {
        this.serverConnector.updateOverlay([]);
    }
    
    onMouseMove(x: number, y: number): void {
        this.serverConnector.updateOverlay([{
            type: 'cursor',
            params: {
                x: x.toString(),
                y: y.toString(),
                caption: this.userName
            }
        }]);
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
        this.overlays.forEach((overlay) => {
            if (overlay.type === 'cursor') {
                const caption = overlay.params.caption;
                ctx.fillStyle = 'white';
                ctx.font = "1em sans-serif";
                ctx.fillText(caption, parseInt(overlay.params.x), parseInt(overlay.params.y));
            }
        });
    }

    public updateOverlays(overlays: Overlay[]): void {
        this.overlays = overlays.filter((overlay) => overlay.userName !== this.userName);
        this.version++;
    }

    public getVersion(): number {
        return this.version;
    }
}