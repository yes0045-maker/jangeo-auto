const fs = require("fs");
const path = require("path");

function read(file) {
    return fs.readFileSync(file, "utf8");
}

function buildPrompt(userRequest) {

    const config = JSON.parse(
        read(path.join(__dirname, "..", "config.json"))
    );

    const salesFormula = read(
        path.join(__dirname, "..", "templates", "sales-formula.md")
    );

    const hooks = read(
        path.join(__dirname, "..", "prompts", "hook-library.md")
    );

    const cta = read(
        path.join(__dirname, "..", "prompts", "cta-library.md")
    );

    const shortsTemplate = read(
        path.join(__dirname, "..", "prompts", "shorts-template.md")
    );

    return `# 프로젝트 정보

브랜드 : ${config.brand}

제품 : ${config.product}

타깃 : ${config.target}

톤 : ${config.tone}

---

# 사용자 요청

${userRequest}

---

${salesFormula}

---

${hooks}

---

${cta}

---

${shortsTemplate}
`;
}

module.exports = buildPrompt;