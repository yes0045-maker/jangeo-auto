const fs = require("fs");
const path = require("path");

function getTimestamp() {
    const now = new Date();

    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");

    const hh = String(now.getHours()).padStart(2, "0");
    const mi = String(now.getMinutes()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}_${hh}${mi}`;
}

function saveResult(prompt, result = "") {

    const folder = path.join(
        __dirname,
        "..",
        "outputs",
        getTimestamp()
    );

    fs.mkdirSync(folder, { recursive: true });

    fs.writeFileSync(
        path.join(folder, "prompt.md"),
        prompt,
        "utf8"
    );

    fs.writeFileSync(
        path.join(folder, "result.md"),
        result,
        "utf8"
    );

    console.log("📁 저장 위치");
    console.log(folder);
}

module.exports = saveResult;