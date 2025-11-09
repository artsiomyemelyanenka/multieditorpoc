import express from 'express';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { Server } from 'socket.io';
import { EditorOrchestrator } from './src/EditorOrchestrator.js';
import type { EditingDocument } from './src/model/EditingDocument.js';

const port = 4000;
const app = express();
const server = createServer(app);
const io = new Server(server);
const editorOrchestrator = new EditorOrchestrator(io);

app.get('/', (req, res) => {
  res.json({ message: 'Hello!' });
});

io.on('connection', (socket) => {
  editorOrchestrator.newConnection(socket);
});

server.listen(port, () => {
  console.log(`server running at http://localhost:${port}`);
});