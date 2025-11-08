const { timestamp } = require('../utils/helpers');

module.exports = {
	bind(socket, io) {
		socket.on('sendMessage', ({ room, user, text }) => {
			const payload = {
				user: user || 'Anonymous',
				text,
				time: timestamp()
			};
			if (room) {
				io.to(room).emit('message', payload);
			} else {
				io.emit('message', payload);
			}
		});
	}
};
