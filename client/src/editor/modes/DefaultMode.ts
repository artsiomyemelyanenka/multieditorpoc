import type { ServerConnector } from "../ServerConnector";
import type { EditModeListener, EditModeResult } from "./EditModeListener";

export class DefaultMode implements EditModeListener {
    private userName: string;
    private serverConnector: ServerConnector;

    constructor(serverConnector: ServerConnector, userName: string) {
        this.serverConnector = serverConnector;
        this.userName = userName;
    }
    onMouseLeave(): EditModeResult {
        this.serverConnector.updateOverlay([]);
        return { overlays: null, exitState: false };
    }
    
    onMouseMove(x: number, y: number): EditModeResult {
        this.serverConnector.updateOverlay([{
            type: 'cursor',
            params: {
                x: x.toString(),
                y: y.toString(),
                caption: this.userName
            }
        }]);
        return { overlays: null, exitState: false };
    }
    
    onClick(_x: number, _y: number): EditModeResult {
        console.log(`clicked at ${_x}, ${_y}`);
        return { overlays: null, exitState: false };
    }
}