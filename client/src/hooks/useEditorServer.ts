import { useEffect, useRef, useState } from "react";
import { CanvasController } from "../editor/CanvasController";
import type { EditingDocument } from "../model/EditingDocument";
import { io, Socket } from "socket.io-client";
import { ServerConnector } from "../editor/ServerConnector";
import type { Overlay } from "../model/Overlay";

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
            socket.on('connect', () => {
                console.log('connected to server');
            });
            socket.on('document', (doc: EditingDocument) => {
                canvasControllerRef.current!.setDocument(doc);
                setVersion(canvasControllerRef.current!.getVersion());
            });
            socket.on('overlays', (overlays: Overlay[]) => {
                const notMe = overlays.filter((overlay) => overlay.userName !== userName); // TODO AY, should be on the server
                canvasControllerRef.current!.updateOverlays(notMe as Overlay[]);
                setVersion(canvasControllerRef.current!.getVersion());
            });
        }

        canvasControllerRef.current = new CanvasController(
            new ServerConnector(socket),
            userName,
            setVersion
        );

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

    function setMode(mode: "default" | "addShape") {
        if (canvasControllerRef.current) {
            canvasControllerRef.current.setMode(mode);
        }
    }

    return { drawer, version, listener: canvasControllerRef.current || null, setMode } 
}