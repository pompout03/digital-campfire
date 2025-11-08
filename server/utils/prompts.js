const prompts = [
	"Share a favorite outdoor memory.",
	"If you could have one campfire snack forever, what would it be?",
	"What's a small habit that made a big difference for you?"
];

module.exports = {
	randomPrompt() {
		return prompts[Math.floor(Math.random() * prompts.length)];
	}
};
