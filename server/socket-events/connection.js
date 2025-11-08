const messages = require('./messages');
const rooms = require('./rooms');
const prompts = require('../utils/prompts');

module.exports = function socketConnection(io) {
	io.on('connection', (socket) => {
		// join a default 'campfire' room
		const defaultRoom = 'campfire';
		const joined = rooms.joinRoom(socket, defaultRoom);
		socket.emit('connected', { id: socket.id, joinedDefault: joined, prompt: prompts.randomPrompt() });

		// bind message events for this socket
		messages.bind(socket, io);

		socket.on('joinRoom', ({ room }) => {
			const ok = rooms.joinRoom(socket, room);
			socket.emit('joinResult', { room, ok, count: rooms.getRoomCount(room) });
			if (ok) {
				io.to(room).emit('system', { text: `${socket.id} joined ${room}` });
			} else {
				socket.emit('system', { text: `Room ${room} is full (limit ${require('../config/constants').MAX_USERS_PER_ROOM}).` });
			}
		});

		socket.on('leaveRoom', ({ room }) => {
			rooms.leaveRoom(socket, room);
			socket.emit('left', { room });
			io.to(room).emit('system', { text: `${socket.id} left ${room}` });
		});

		socket.on('disconnect', () => {
			// naive cleanup: try removing from known rooms
			rooms.getRooms().forEach((room) => {
				rooms.leaveRoom(socket, room);
			});
		});
	});
};
