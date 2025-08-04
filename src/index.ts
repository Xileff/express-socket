import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
  },
});

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('join_outlet', (outletName: string) => {
    socket.join(outletName);
    console.log(`Socket ${socket.id} joined room ${outletName}`);
    socket.emit('join_outlet', outletName);
  });

  socket.on('send_update', (args: { outletName: string; message: string }) => {
    io.to(args.outletName).emit('receive_update', args.message);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

app.get('/', (req, res) => {
  res.send('Socket.IO + TS server running!');
});

httpServer.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
