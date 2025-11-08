const socket = io();

socket.on('connected', (data) => {
	const promptEl = document.getElementById('prompt');
	if (promptEl && data.prompt) promptEl.textContent = 'Prompt: ' + data.prompt;
});

socket.on('message', (msg) => {
	const evt = new CustomEvent('campfire:message', { detail: msg });
	window.dispatchEvent(evt);
});

socket.on('system', (obj) => {
	const evt = new CustomEvent('campfire:system', { detail: obj });
	window.dispatchEvent(evt);
});

socket.on('joinResult', (info) => {
	const evt = new CustomEvent('campfire:join', { detail: info });
	window.dispatchEvent(evt);
});
