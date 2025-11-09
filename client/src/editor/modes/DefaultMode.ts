import type { Overlay } from "../../model/Overlay";
import type { ServerConnector } from "../ServerConnector";
import type { EditModeListener } from "./EditModeListener";

export class DefaultMode implements EditModeListener {
    private userName: string;
    private serverConnector: ServerConnector;

    constructor(serverConnector: ServerConnector, userName: string) {
        this.serverConnector = serverConnector;
        this.userName = userName;
    }
    onMouseLeave() {
        this.serverConnector.updateOverlay([]);
        return null;
    }
    
    onMouseMove(x: number, y: number): Overlay[] | null {
        this.serverConnector.updateOverlay([{
            type: 'cursor',
            params: {
                x: x.toString(),
                y: y.toString(),
                caption: this.userName
            }
        }]);
        return null;
    }
    
    onClick(_x: number, _y: number): Overlay[] | null {
        console.log(`clicked at ${_x}, ${_y}`);
        return null;
    }
}