import type { Overlay } from "../../model/Overlay";

export interface EditModeResult {
    overlays: Overlay[] | null;
    exitState: boolean;
}

export interface EditModeListener {
    onClick(x: number, y: number): EditModeResult;
    onMouseMove(x: number, y: number): EditModeResult;
    onMouseLeave(): EditModeResult;
}