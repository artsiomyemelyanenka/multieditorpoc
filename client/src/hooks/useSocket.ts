import { io } from "socket.io-client";

export function useSocket() {
    const socket = io();
    socket.on('connect', () => {
        console.log('connected to server');
    });
    socket.on('disconnect', () => {
        console.log('disconnected from server');
    });
    return socket;
}
