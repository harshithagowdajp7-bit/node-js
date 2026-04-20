const fs = require('fs');

const readableStream = fs.createReadStream("docs/Hugefile.txt", { encoding: "utf8" });
const writableStream = fs.createWriteStream("docs/Hugefile_copy.txt");

readableStream.pipe(writableStream);

readableStream.on("error", (err) => {
    console.error("Read error:", err.message);
});

writableStream.on("error", (err) => {
    console.error("Write error:", err.message);
});

writableStream.on("finish", () => {
    console.log("File copy completed.");
});