const buildPrompt = require("./build-prompt");
const saveResult = require("./save-result");
const AIEngine = require("./ai-engine");

async function main() {

    const userRequest =
        process.argv.slice(2).join(" ") || "장어즙 쇼츠 10개 만들어";

    console.log("==================================");
    console.log("🎬 Jangeo Shorts Factory V2");
    console.log("==================================");

    console.log("");
    console.log("📝 사용자 요청");
    console.log(userRequest);
    console.log("");

    // 1. Prompt 생성
    const prompt = buildPrompt(userRequest);

    // 2. AI Engine 실행
    const engine = new AIEngine();
    const result = await engine.generate(prompt);

    // 3. 결과 저장
    saveResult(prompt, result);

    console.log("");
    console.log("✅ 완료");

}

main().catch(console.error);