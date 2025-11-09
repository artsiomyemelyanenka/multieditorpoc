import { Server, Socket } from 'socket.io';
import throttle from 'lodash.throttle';
import type { EditingDocument } from './model/EditingDocument.js';
import type { Overlay } from './model/Overlay.js';

export class EditorOrchestrator {

    private doc: EditingDocument;
    private overlays: Record<string, Overlay[]> = {};
    private throttledBroadcastOverlays: () => void;


    constructor(private io: Server) {
        this.doc = {
            components: [
              { x: 10, y: 10, width: 100, height: 50 },
              { x: 150, y: 20, width: 80, height: 80 },
            ]
          }
        this.throttledBroadcastOverlays = throttle(() => this.broadcastOverlays(), 200);
    }

    public newConnection(socket: Socket) {
        const token = socket.handshake.auth.token;
        if (!token) {
            console.error('no token provided');
            socket.disconnect();
            return;
        }
        const userName = token; // token validation in real world
        console.log(`a user connected: ${userName}`);
        setTimeout(() => {
            console.log(`emitting document to ${userName}`);
            socket.emit('document', this.doc);
        }, 1000);
        socket.on('disconnect', () => {
          console.log(`user disconnected: ${userName}`);
          delete this.overlays[userName];
          this.throttledBroadcastOverlays();
        });
      
        socket.on('updateOverlays', (overlays: Overlay[]) => {
            console.log(`received overlays from ${userName}.`);
            this.setOverlays(userName, overlays);
        });
    }

    private setOverlays(userName: string, overlays: Overlay[]) {
        overlays.forEach((overlay) => {
            overlay.userName = userName;
        });
        this.overlays[userName] = overlays;
        this.throttledBroadcastOverlays();
    }

    private broadcastOverlays() {
        const allOverlays = Object.values(this.overlays).flat();
        this.io.emit('overlays', allOverlays);
    }
}