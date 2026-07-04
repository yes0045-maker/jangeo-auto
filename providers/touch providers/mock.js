async function generate(prompt) {

    return `# Mock AI

Prompt 길이 : ${prompt.length}

다음 단계에서 OpenAI로 교체됩니다.
`;

}

module.exports = {
    generate
};