import type { Overlay } from "../../model/Overlay";
import type { ServerConnector } from "../ServerConnector";
import type { EditModeListener } from "./EditModeListener";

const defaultShapeSize = {
    width: 100,
    height: 50,
}

export class AddShapeMode implements EditModeListener {
    serverConnector: ServerConnector;

    constructor(serverConnector: ServerConnector) {
        this.serverConnector = serverConnector;
    }

    onClick(x: number, y: number): Overlay[] | null {
        console.log(`add shape at ${x}, ${y}`);
        return null;
    }

    onMouseMove(x: number, y: number): Overlay[] | null {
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
        return [shapeOverlay];
    }
 
    onMouseLeave(): Overlay[] | null {
        this.serverConnector.updateOverlay([]);
        return null;
    }
}