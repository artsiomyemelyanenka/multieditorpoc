import { Socket } from 'socket.io';
import type { EditingDocument } from './model/EditingDocument.js';

export class EditorOrchestrator {

    private doc: EditingDocument;

    constructor() {
        this.doc = {
            components: [
              { x: 10, y: 10, width: 100, height: 50 },
              { x: 150, y: 20, width: 80, height: 80 },
            ]
          }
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
        });
      
    }
}