import { useEffect, useRef, useState } from "react";
import { CanvasController } from "../editor/CanvasController";
import type { EditingDocument } from "../model/EditingDocument";
import { io, Socket } from "socket.io-client";

//module-level singleton to prevent duplicate connections
let socket: Socket | null = null;

export function useEditorServer(userName: string) {

    const canvasControllerRef = useRef<CanvasController | null>(null);
    const [version, setVersion] = useState(0);

    useEffect(() => {
        // Create socket connection only once (even with React Strict Mode)
        if (!socket) {
            socket = io({
                auth: {
                    token: userName
                }
            });
        }

        canvasControllerRef.current = new CanvasController();
        socket.on('connect', () => {
            console.log('connected to server 2');
        });
        socket.on('document', (doc: EditingDocument) => {
            console.log(`received document: ${doc}`);
            canvasControllerRef.current!.setDocument(doc);
            setVersion(canvasControllerRef.current!.getVersion());
        });


        return () => {
            // Don't disconnect here - let it persist across re-renders
            // The socket will be cleaned up when the page is closed or user name changes
        };
    }, [userName]); // name change isn't handled properly, it's a prof of concept

    
    function drawer(ctx: CanvasRenderingContext2D) {
        if (canvasControllerRef.current) {
            canvasControllerRef.current.draw(ctx);
        }
    }

    return { drawer, version };
}