import type { Overlay } from "../../model/Overlay";
import type { ServerConnector } from "../ServerConnector";
import type { EditModeListener, EditModeResult } from "./EditModeListener";

const defaultShapeSize = {
    width: 100,
    height: 50,
}

export class AddShapeMode implements EditModeListener {
    serverConnector: ServerConnector;

    constructor(serverConnector: ServerConnector) {
        this.serverConnector = serverConnector;
    }

    onClick(x: number, y: number): EditModeResult {
        this.serverConnector.sendCommand('addShape', {
            x: x.toString(),
            y: y.toString(),
            width: defaultShapeSize.width.toString(),
            height: defaultShapeSize.height.toString(),
        });
        this.serverConnector.updateOverlay([]);
        return { overlays: null, exitState: true };
    }

    onMouseMove(x: number, y: number): EditModeResult {
        const shapeOverlay: Overlay = {
            type: 'placeholder',
            params: {
                x: x.toString(),
                y: y.toString(),
                width: defaultShapeSize.width.toString(),
                height: defaultShapeSize.height.toString(),
            }
        }
        this.serverConnector.updateOverlay([shapeOverlay]);
        return { overlays: [shapeOverlay], exitState: false };
    }
 
    onMouseLeave(): EditModeResult {
        this.serverConnector.updateOverlay([]);
        return { overlays: null, exitState: false };
    }
}