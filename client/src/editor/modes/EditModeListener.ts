import type { Overlay } from "../../model/Overlay";

export interface EditModeListener {
    onClick(x: number, y: number): Overlay[] | null;
    onMouseMove(x: number, y: number): Overlay[] | null;
    onMouseLeave(): Overlay[] | null;
}