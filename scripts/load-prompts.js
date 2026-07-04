const fs = require("fs");
const path = require("path");

function readPrompt(fileName) {
    const filePath = path.join(__dirname, "..", "prompts", fileName);

    if (!fs.existsSync(filePath)) {
        return "";
    }

    return fs.readFileSync(filePath, "utf8");
}

function loadPrompts() {
    return {
        agent: readPrompt("eel-marketing-agent.md"),
        hooks: readPrompt("hook-library.md"),
        cta: readPrompt("cta-library.md"),
        template: readPrompt("shorts-template.md"),
        image: readPrompt("image-prompts.md"),
        video: readPrompt("video-prompts.md")
    };
}

module.exports = loadPrompts;