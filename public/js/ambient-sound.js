const AmbientSound = (function () {
	const sound = new Howl({
		src: ['assets/sounds/fire-ambience.mp3'],
		loop: true,
		volume: 0.45
	});
	let playing = false;
	return {
		toggle() {
			if (playing) {
				sound.pause();
				playing = false;
			} else {
				sound.play();
				playing = true;
			}
			return playing;
		},
		isPlaying() { return playing; }
	};
})();
