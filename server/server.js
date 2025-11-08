const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const socketConnection = require('./socket-events/connection');
const { DEFAULT_PORT } = require('./config/constants');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, '..', 'public')));

// mount socket handlers
socketConnection(io);

server.listen(DEFAULT_PORT, () => {
	console.log(`Digital Campfire running on http://localhost:${DEFAULT_PORT}`);
});
