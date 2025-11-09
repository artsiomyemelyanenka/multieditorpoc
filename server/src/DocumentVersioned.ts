import type { Command } from "./model/Command.js";
import type { EditingDocument } from "./model/EditingDocument.js";

export class DocumentVersioned {
    private initialDoc: EditingDocument;
    private commands: Command[] = [];
    currentDoc: EditingDocument;
 
    constructor(initialDoc: EditingDocument) {
        this.initialDoc = initialDoc;
        this.currentDoc = structuredClone(initialDoc);
    }

    public addCommand(command: Command) {
        this.commands.push(command);
        this.recalculateDocument();
    }

    private recalculateDocument() {
        const newDoc: EditingDocument = structuredClone(this.initialDoc);
        this.commands.forEach((c) => {
            if (c.cmd === 'addShape') {
                const requiredParams = ['x', 'y', 'width', 'height'];
                const hasAllParams = requiredParams.every(param => c.params && c.params[param] !== undefined);
                if (!hasAllParams) {
                    return;
                }
                newDoc.components.push({
                    x: parseInt(c.params.x!),
                    y: parseInt(c.params.y!),
                    width: parseInt(c.params.width!),
                    height: parseInt(c.params.height!),
                });
            }
        });
        this.currentDoc = newDoc;
    }

    public getCurrentVersion() {
        return this.currentDoc;
    }
}