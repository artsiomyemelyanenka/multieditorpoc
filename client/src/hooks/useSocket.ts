import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";

// Module-level singleton to prevent duplicate connections
let socketInstance: Socket | null = null;

export function useSocket() {
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        // Create socket connection only once (even with React Strict Mode)
        if (!socketInstance) {
            socketInstance = io();
            
            socketInstance.on('connect', () => {
                console.log('connected to server');
            });
            
            socketInstance.on('disconnect', () => {
                console.log('disconnected from server');
            });
        }

        socketRef.current = socketInstance;

        // Cleanup function - only disconnect on final unmount
        return () => {
            // Don't disconnect here - let it persist across re-renders
            // The socket will be cleaned up when the page is closed
        };
    }, []);

    return socketRef.current;
}
