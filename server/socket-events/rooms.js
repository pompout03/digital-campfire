const { MAX_USERS_PER_ROOM } = require('../config/constants');

const rooms = new Map(); // roomName -> Set(socket.id)

function ensureRoom(name) {
	if (!rooms.has(name)) rooms.set(name, new Set());
	return rooms.get(name);
}

module.exports = {
	joinRoom(socket, roomName) {
		const set = ensureRoom(roomName);
		if (set.size >= MAX_USERS_PER_ROOM) {
			return false;
		}
		set.add(socket.id);
		socket.join(roomName);
		return true;
	},
	leaveRoom(socket, roomName) {
		if (!rooms.has(roomName)) return;
		const set = rooms.get(roomName);
		set.delete(socket.id);
		socket.leave(roomName);
		if (set.size === 0) rooms.delete(roomName);
	},
	getRoomCount(roomName) {
		const set = rooms.get(roomName);
		return set ? set.size : 0;
	},
	getRooms() {
		return Array.from(rooms.keys());
	}
};
