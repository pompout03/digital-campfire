(function () {
	const form = document.getElementById('message-form');
	const input = document.getElementById('message-input');
	const userInput = document.getElementById('username');
	const messages = document.getElementById('messages');
	const toggleSoundBtn = document.getElementById('toggle-sound');

	function addMessage({ user, text, time }) {
		const el = document.createElement('div');
		el.className = 'message';
		el.innerHTML = `<div class="meta">${user} • ${new Date(time).toLocaleTimeString()}</div><div class="text">${escapeHtml(text)}</div>`;
		messages.appendChild(el);
		messages.scrollTop = messages.scrollHeight;
	}

	function addSystem(text) {
		const el = document.createElement('div');
		el.className = 'message';
		el.innerHTML = `<div class="meta">system</div><div class="text">${escapeHtml(text)}</div>`;
		messages.appendChild(el);
		messages.scrollTop = messages.scrollHeight;
	}

	function escapeHtml(s) {
		return (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
	}

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const text = input.value.trim();
		if (!text) return;
		const user = userInput.value.trim() || 'Me';
		socket.emit('sendMessage', { room: 'campfire', user, text });
		input.value = '';
	});

	window.addEventListener('campfire:message', (ev) => addMessage(ev.detail));
	window.addEventListener('campfire:system', (ev) => addSystem(ev.detail.text));

	toggleSoundBtn.addEventListener('click', () => {
		const playing = AmbientSound.toggle();
		toggleSoundBtn.textContent = playing ? 'Stop Fire' : 'Play Fire';
	});
})();