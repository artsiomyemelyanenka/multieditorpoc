import type { Socket } from "socket.io-client";
import type { Overlay } from "../model/Overlay";

export class ServerConnector {
    private socket: Socket;

    constructor(socket: Socket) {
        this.socket = socket;
    }

    public updateOverlay(overlays: Overlay[]) {
        this.socket.emit('updateOverlays', overlays);
    }
}