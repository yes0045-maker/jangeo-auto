class AIEngine {

    async generate(prompt) {

        console.log("================================");
        console.log("🤖 AI Engine");
        console.log("================================");

        console.log("현재는 Mock Engine입니다.");
        console.log("다음 단계에서 GPT와 연결합니다.");

        return `# AI 응답

현재 AI Engine 테스트 중입니다.

전달된 Prompt 길이

${prompt.length} 글자

다음 단계에서 GPT-5.5와 연결됩니다.
`;

    }

}

module.exports = AIEngine;