import type { EditingDocument } from "../model/EditingDocument";
import type { Overlay } from "../model/Overlay";
import type { CanvasListener } from "./CanvasListener";
import { AddShapeMode } from "./modes/AddShape";
import { DefaultMode } from "./modes/DefaultMode";
import type { EditModeListener, EditModeResult } from "./modes/EditModeListener";
import type { ServerConnector } from "./ServerConnector";
import type { IShapeController } from "./shapes/IShapeController";
import { RectangleController } from "./shapes/RectangleController";

export class CanvasController implements CanvasListener {
    private doc: EditingDocument | null = null;
    private shapeControllers: IShapeController[] = [];
    private version: number;
    //private serverConnector: ServerConnector;
    userName: string;
    overlays: Overlay[] = [];
    localOverlays: Overlay[] | null = null;
    defaultMode: DefaultMode;
    addShapeMode: AddShapeMode;
    currentMode: EditModeListener;
    forceLocalVersionUpdate: (version: number) => void;
    

    constructor(serverConnector: ServerConnector, userName: string, forceLocalVersionUpdate: (version: number) => void) {
        //this.serverConnector = serverConnector;
        this.userName = userName;
        this.version = 0;
        this.defaultMode = new DefaultMode(serverConnector, userName);
        this.addShapeMode = new AddShapeMode(serverConnector);
        this.currentMode = this.defaultMode;
        this.forceLocalVersionUpdate = forceLocalVersionUpdate;
    }

    onMouseLeave() {
        const result = this.currentMode.onMouseLeave();
        this.processModeUpdate(result);
    }
    
    onMouseMove(x: number, y: number): void {
        const result = this.currentMode.onMouseMove(x, y);
        this.processModeUpdate(result);
    }
    
    onClick(x: number, y: number): void {
        const result = this.currentMode.onClick(x, y);
        this.processModeUpdate(result);
    }

    private processModeUpdate(result: EditModeResult): void {
        if (result.overlays !== this.localOverlays) {
            this.localOverlays = result.overlays;
            this.version++;
            this.forceLocalVersionUpdate(this.version);
        }
        if (result.exitState) {
            this.setMode("default");
        }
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
        [...this.overlays, ...(this.localOverlays || [])].forEach((overlay) => {
            // in prod code, it will be a separate fn to draw each overlay type + smooth animation
            if (overlay.type === 'cursor') {
                ctx.save();
                const caption = overlay.params.caption;
                ctx.fillStyle = 'white';
                ctx.font = "1em sans-serif";
                ctx.fillText(caption, parseInt(overlay.params.x), parseInt(overlay.params.y));
                ctx.restore();
            }
            if (overlay.type === 'placeholder') {
                ctx.save();
                ctx.setLineDash([6, 4]);
                ctx.strokeStyle = "gray";
                ctx.strokeRect(
                    parseInt(overlay.params.x),
                    parseInt(overlay.params.y),
                    parseInt(overlay.params.width),
                    parseInt(overlay.params.height)
                );
                ctx.restore();
            }
        });
    }

    public updateOverlays(overlays: Overlay[]): void {
        this.overlays = overlays;
        this.version++;
    }

    public setMode(mode: "default" | "addShape"): void {
        if (mode === "default") {
            this.currentMode = this.defaultMode;
        } else if (mode === "addShape") {
            this.currentMode = this.addShapeMode;
        }
    }

    public getVersion(): number {
        return this.version;
    }
}