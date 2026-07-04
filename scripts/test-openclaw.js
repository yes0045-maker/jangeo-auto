const { exec } = require("child_process");

const command =
`openclaw agent \
--message "안녕하세요. 장어즙 쇼츠 제목 3개만 만들어."`;

exec(command, { maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {

    if (error) {
        console.error(error);
        return;
    }

    console.log(stdout);

    if (stderr) {
        console.log(stderr);
    }

});